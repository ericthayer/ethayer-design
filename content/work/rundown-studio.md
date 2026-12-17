+++
title = "Rundown Studio · Case Study · Eric Thayer"
headline = "Rundown Studio"
tagline = "A cross-project status board that writes its own Monday and Friday rundown."
year = "2026"
role = "Design + build"
stack = ["Web Components", "TypeScript", "Claude Code plugin"]
glyph = "RS"
color = "#6844FC"
link = "https://github.com/ericthayer/rundown-studio"
linkLabel = "View on GitHub"
weight = 3
headerStyle = "small bg-dark gradient-blue-purple-270"
+++

## The problem

Running many projects at once meant no single view of where each one left off. Status lived in old threads, and finding it took longer than doing the next step.

## The approach

Rundown Studio is a status board built with vanilla TypeScript Web Components, compiled by `tsc` to native ES modules: no bundler and no runtime dependencies. It ships as a Claude Code plugin with three commands:

- `/rundown:setup` publishes a private board and schedules the rundown.
- `/rundown:checkin` summarizes where a project stands and, after confirmation, writes its row to the board.
- `/rundown:update` republishes the latest board code without touching the data.

The board includes stat filters, a next-step card per project, a decisions rollup and an assistant rail, with light and dark color modes.

## The outcome

Status takes minutes instead of a scavenger hunt. Each person's board and data stay private to their own account, with no API keys or accounts to set up.
