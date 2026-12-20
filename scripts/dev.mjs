#!/usr/bin/env node
// Runs the Hugo dev server and restarts it when an .scss file changes.
// config.toml sets assetDir = "static", and Hugo 0.127 treats any change
// under static/ as a static file copy, so it never recompiles styles.scss
// in watch mode. A restart (about half a second) rebuilds it; refresh the
// browser afterwards. Plain CSS, templates and content live-reload as usual.
// Extra arguments go to `hugo server`, e.g. npm run dev -- --port 1314
import { spawn } from "node:child_process";
import { watch } from "node:fs";

const args = ["scripts/hugo.sh", "server", "--renderToMemory",
  "--disableLiveReload=false", ...process.argv.slice(2)];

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
  if (!file?.endsWith(".scss")) return;
  clearTimeout(timer);
  timer = setTimeout(() => {
    console.log(`\n${file} changed, restarting Hugo to recompile SCSS…`);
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
