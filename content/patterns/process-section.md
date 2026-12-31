+++
title = "Process Section · Pattern Library · Eric Thayer"
headline = "Process Section"
subtitle = "Tell the story of how a project went, in the shape that fits it."
description = "Process Section: Tell the story of how a project went, in the shape that fits it."
group = "Projects"
weight = 4
outputs = ["HTML", "example"]
exampleNote = "All four styles, from real projects. Scroll inside the frame to see each one."
use = [
  "**Log:** a long project with dates and turning points. Each entry has a type: failed, pivot, iterated or held.",
  "**Decisions:** calls and the reasons for them, one per row.",
  "**Cards:** two to four separate lessons.",
  "**Notes:** two or three short stories that read best in order.",
]
avoid = [
  "A list of features. Use the story blocks.",
  "A project with nothing to tell. Leave it out.",
  "More than one per page.",
]
a11y = [
  "Each type is a word as well as a color.",
  "Entries are an ordered list, so a screen reader says how many there are.",
]
sources = [
  "layouts/partials/2_components/process-log.html",
  "static/css/scss/components/_process-log.scss",
  "static/css/scss/components/_process-variants.scss",
  "static/css/case-editorial.css",
]
usedOn = [
  ["Univia, log", "/work/univia/"],
  ["Slab16, decisions", "/work/slab16/"],
  ["Token Map, cards", "/work/token-map/"],
  ["Rundown, notes", "/work/rundown/"],
]

[[rules]]
  rule = "Pick the shape from the content."
  why = "If the dates matter, use a log. If the reasons matter, use decisions."

[[rules]]
  rule = "Head each entry with what happened."
  why = "“We stopped building on the legacy library” beats “Phase two”."

[[rules]]
  rule = "Include what went wrong."
  why = "A log with no failures reads like a brochure."

[[rules]]
  rule = "Keep entries to three sentences."
  why = "Longer ones belong in the body copy."
+++

```toml
processStyle = "decisions"  # log, decisions, cards or notes
processTitle = "What playing it turned up"
processIntro = "Fixes from the first days of the build."

[[process]]
  kind = "iterated"  # failed, pivot, iterated or held
  when = "2026"
  heading = "What happened"
  body = "Why, and what changed."
```
