+++
topics = ["AI", "developer tools"]
title = "Agents Config · Case Study · Eric Thayer"
headline = "Agents Config"
tagline = "One source of truth for every AI coding assistant."
summary = "agents-config is an npm package and CLI that keeps Copilot, Claude, Cursor, Gemini, Codex and Windsurf on the same standards. It generates each assistant's instruction files from one maintained set of rules, skills and guidelines."
when = "January 2026"
role = "Design + build"
stack = ["npm package", "CLI", "AI tooling"]
glyph = "AC"
color = "#7AA2FF"
tool = true
weight = 12
headerStyle = "small bg-dark hero-graphite hero-pattern pattern-routes"
image = "/images/projects/agents-config.webp"
imageAlt = "agents-init running as a dry run in a React and Vite app, listing the files it would create"
link = "https://www.npmjs.com/package/agents-config"
linkLabel = "View on npm"
workType = "Open source, MIT"

processStyle = "notes"
processTitle = "How it grew"
[[links]]
  href = "https://github.com/ericthayer/agents-config"
  label = "Source on GitHub"

[[story]]
  heading = "Instruction files drift"
  body = "Teams switch between assistants depending on the task. Without a shared source, each tool's instructions drift and the same codebase gets different behavior from each one."

[[story]]
  heading = "Init, then analyze"
  body = "npx agents-init detects the framework, styling and database, asks which assistants you use, then writes shared rules and skills into .agents/ and an adapter file for each assistant. agents-analyze scans the codebase to tailor them."

[[story]]
  heading = "Safe by default"
  body = "Dry runs write nothing, existing files are kept unless you pass --force, and unattended runs fail rather than guess between stacks."

[[process]]
  kind = "iterated"
  heading = "From React only to three frameworks"
  when = "October 2026"
  body = "It started as a React package. Version 1.6.0 added Angular and Vue presets on a shared core, and the original agents-config package stays a supported React entry point rather than being deprecated."
+++
