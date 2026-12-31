+++
title = "Process Section · Pattern Library · Eric Thayer"
headline = "Process Section"
subtitle = "Tell the story of how a project went."
intro = "Pick the style that fits the story: a log when dates matter, decisions when reasons matter, cards for separate lessons, or notes for short stories. Leave it out if there’s nothing to tell."
description = "Process Section: Tell the story of how a project went, in the shape that fits it."
group = "Projects"
weight = 4
outputs = ["HTML", "example"]
art = "line 27.3 12 1.4 56, dot.on 28 16 4, line.gray-700 42 12 38, line 42 19 60, dot.on 28 40 4, line.gray-700 42 36 48, line 42 43 54, dot.on 28 64 4, line.gray-700 42 60 32, line 42 67 58"
a11y = [
  "Each type is a word and a color",
  "An ordered list",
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
  rule = "Show what failed"
  why = "A story with only wins reads like a brochure."
  alt = "A timeline with a failure in it, not one with only wins."
  do = "line 27.3 14 1.4 52, dot.tint 28 16 6, tick.on 25.3 13 5, dot.on 28 40 6, cross.white 25.7 37.7 4.6, dot.tint 28 64 6, tick.on 25.3 61 5, line 42 14 58, line 42 38 46, line 42 62 54"
  dont = "line 27.3 14 1.4 52, dot.tint 28 16 6, tick.on 25.3 13 5, dot.tint 28 40 6, tick.on 25.3 37 5, dot.tint 28 64 6, tick.on 25.3 61 5, line 42 14 58, line 42 38 46, line 42 62 54"

[[rules]]
  rule = "Three sentences, tops"
  why = "Longer stories belong in the page itself."
  alt = "Three lines under a heading, not eight."
  do = "panel 14 8 92 64, line.gray-700 24 22 40 5, line.on 24 37 72, line.on 24 45 66, line.on 24 53 40"
  dont = "panel 14 8 92 64, line.gray-700 24 14 40 5, line.on 24 24.0 72, line.on 24 30.4 66, line.on 24 36.8 72, line.on 24 43.2 60, line.on 24 49.6 72, line.on 24 56.0 68, line.on 24 62.400000000000006 34"

[[rules]]
  rule = "One per page"
  why = "Two timelines make people wonder which one to follow."
  alt = "One timeline, not two."
  do = "panel 14 8 92 64, line.gray-700 24 16 36 4, line.on 27.3 30 1.4 30, dot.on 28 31 3, dot.on 28 45 3, dot.on 28 59 3, line 38 29.5 50, line 38 43.5 56, line 38 57.5 40"
  dont = "panel 14 8 92 64, line.on 27.3 17 1.4 14, dot.on 28 18 3, dot.on 28 31 3, line 38 16.5 50, line 38 29.5 56, line.on 27.3 47 1.4 14, dot.on 28 48 3, dot.on 28 61 3, line 38 46.5 50, line 38 59.5 40"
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
