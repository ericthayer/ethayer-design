+++
title = "Process Section · Pattern Library · Eric Thayer"
headline = "Process Section"
description = "Process Section: Tell the story of how a project went, in the shape that fits it."
group = "Projects"
weight = 4
outputs = ["HTML", "example"]
art = "line.on 27 6 3 68, dot.on 28.5 14 7, line.on 44 9 40 5, line 44 18 62, dot.on 28.5 40 7, line.on 44 35 52 5, line 44 44 56, dot.on 28.5 66 7, line.on 44 61 34 5, line 44 70 60"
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
  alt = "A timeline with a failure in it, not one with only wins."
  do = "line 23 10 2 60, dot.teal-700 24 14 8, tick.white 20.5 10.5 7, line 42 12 60, dot.red-700 24 40 8, cross.white 21 37 6, line 42 38 50, dot.teal-700 24 66 8, tick.white 20.5 62.5 7, line 42 64 56"
  dont = "line 23 10 2 60, dot.teal-700 24 14 8, tick.white 20.5 10.5 7, line 42 12 60, dot.teal-700 24 40 8, tick.white 20.5 36.5 7, line 42 38 50, dot.teal-700 24 66 8, tick.white 20.5 62.5 7, line 42 64 56"

[[rules]]
  rule = "Three sentences, tops"
  alt = "Three lines under a heading, not eight."
  do = "line.on 20 16 56 8, line 20 34 80, line 20 44 74, line 20 54 48"
  dont = "line.on 20 6 56 8, line 20 19 80, line 20 27 74, line 20 35 80, line 20 43 68, line 20 51 80, line 20 59 76, line 20 67 40"

[[rules]]
  rule = "One per page"
  alt = "One timeline, not two."
  do = "line 14 8 50 7, line.on 21 24 2 48, dot.on 22 28 5, line 34 26 60, dot.on 22 48 5, line 34 46 66, dot.on 22 68 5, line 34 66 50"
  dont = "line.on 21 6 2 28, dot.on 22 10 5, line 34 8 60, dot.on 22 30 5, line 34 28 66, line.on 21 46 2 28, dot.on 22 50 5, line 34 48 60, dot.on 22 70 5, line 34 68 50"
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
