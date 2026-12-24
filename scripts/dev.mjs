#!/usr/bin/env node
// Runs the Hugo dev server and restarts it when an .scss file or
// static/css/site.css changes (site.css is bundled with the compiled Sass).
// config.toml sets assetDir = "static", and Hugo 0.127 treats any change
// under static/ as a static file copy, so it never recompiles styles.scss
// in watch mode. A restart (about half a second) rebuilds it; refresh the
// browser afterwards. Plain CSS, templates and content live-reload as usual.
// Extra arguments go to `hugo server`, e.g. npm run dev -- --port 1314
//
// --phone (npm run dev:phone) serves the site to other devices on the same
// Wi-Fi. Hugo puts the base URL in stylesheet links, so it has to be this
// Mac's network address: "localhost" on a phone means the phone.
import { spawn } from "node:child_process";
import { watch } from "node:fs";
import { networkInterfaces } from "node:os";

const extra = process.argv.slice(2).filter((arg) => arg !== "--phone");

if (process.argv.includes("--phone")) {
  // Wi-Fi and Ethernet are en0, en1…; this skips VPN and virtual adapters.
  const address = Object.entries(networkInterfaces())
    .filter(([name]) => /^(en|eth|wl)/.test(name))
    .sort(([a], [b]) => a.localeCompare(b, "en", { numeric: true }))
    .flatMap(([, list]) => list)
    .find((item) => item.family === "IPv4" && !item.internal)?.address;
  if (!address) {
    console.error("No Wi-Fi or Ethernet address found. Connect to a network and try again.");
    process.exit(1);
  }
  const at = extra.findIndex((arg) => arg === "--port" || arg === "-p");
  const port = at < 0 ? "1314" : extra[at + 1];
  if (at < 0) extra.push("--port", port);
  extra.push("--bind", "0.0.0.0", "--baseURL", `http://${address}`);
  console.log(`\nOn your phone, on the same Wi-Fi, open:\n\n  http://${address}:${port}/\n\nAnyone on this network can open it until you press Ctrl+C.\n`);
}

const args = ["scripts/hugo.sh", "server", "--renderToMemory",
  "--disableLiveReload=false", ...extra];

let hugo;
let restarting = false;
let timer;

function start() {
  hugo = spawn("sh", args, { stdio: "inherit" });
  hugo.on("exit", (code) => {
    if (restarting) {
      restarting = false;
      start();
    } else {
      process.exit(code ?? 0);
    }
  });
}

watch("static", { recursive: true }, (_event, file) => {
  const bundled = file?.endsWith(".scss") || file?.replaceAll("\\", "/") === "css/site.css";
  if (!bundled) return;
  clearTimeout(timer);
  timer = setTimeout(() => {
    console.log(`\n${file} changed, restarting Hugo to rebuild styles…`);
    restarting = true;
    hugo.kill("SIGTERM");
  }, 150);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    restarting = false;
    hugo.kill(signal);
  });
}

start();
