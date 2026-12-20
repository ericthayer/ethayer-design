+++
walkthroughs = true
topics = ["AI", "developer tools"]
title = "Rundown · Case Study · Eric Thayer"
headline = "Rundown"
tagline = "A Claude Code plugin that keeps every project's status on one board."
summary = "Rundown is a Claude Code plugin and cross-project status board. One command publishes a private board to your Claude account, check-ins write each project's state, and a scheduled rundown keeps it current."
when = "October 2026"
role = "Design + build"
stack = ["Claude Code plugin", "Web Components", "TypeScript"]
glyph = "RD"
color = "#D97757"
tool = true
weight = 10
headerStyle = "small bg-dark hero-graphite hero-pattern pattern-board"
image = "/images/projects/rundown.webp"
phone = "/images/work/rundown-phone.webp"
phoneAlt = "Rundown’s mobile Projects board in dark mode with status tabs and a filter button"
imageAlt = "Rundown: the Projects board in light mode with the assistant rail open"
link = "https://github.com/ericthayer/rundown-studio"
linkLabel = "View on GitHub"
workType = "Claude Code plugin"

processStyle = "notes"
processTitle = "Notes from the releases"

[[story]]
  heading = "Too many projects, no single view"
  body = "Work spread across repos, deploys and Claude projects, and the only way to know where each one stood was to open it. Rundown puts left off, next step, blockers and open decisions for every project on one board."

[[story]]
  heading = "Three commands"
  body = "/rundown:setup publishes a private board into your own Claude account and schedules the rundown. /rundown:checkin summarizes the project you're in and writes its row once you confirm. /rundown:update ships new board code to the same link and keeps your data."

[[story]]
  heading = "No backend to run"
  body = "The board is vanilla TypeScript Web Components compiled to native ES modules, with no bundler and no runtime dependencies. It ships as a Claude artifact, which provides the database and model answers, so there are no API keys or accounts to set up."

[[process]]
  kind = "iterated"
  heading = "Installs that worked in Claude Code but not claude.ai"
  when = "October 2026"
  body = "The first plugin shared the board and templates between skills. claude.ai installs each skill on its own, so v1.7.3 moved the board and templates inside each skill, and v1.7.4 stops setup cleanly where the artifact tools are missing."

[[process]]
  kind = "iterated"
  heading = "Showing where the rundown looked"
  when = "December 2026"
  body = "v1.9.0 added a Sources section to every project: what the rundown last read from GitHub, Netlify, artifacts and Claude projects, plus a watch list and a way to log an update by hand."

[[gallery]]
  src = "/images/work/rundown-1.webp"
  slice = "/images/work/rundown-1-mobile.webp"
  video = "/images/work/rundown-1.webm"
  alt = "Filter the project board and open a project to see its next step."

[[gallery]]
  src = "/images/work/rundown-2.webp"
  slice = "/images/work/rundown-2-mobile.webp"
  video = "/images/work/rundown-2.webm"
  alt = "Explore the assistant panel and switch the board from dark to light."
+++
