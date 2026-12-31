+++
title = "Page Banner · Pattern Library · Eric Thayer"
headline = "Page Banner"
description = "Page Banner: Open an inner page with its title and one line on what it holds."
group = "Page"
weight = 1
outputs = ["HTML", "example"]
art = "box 18 10 84 70, path.on M18 10H102V44C88 39 77 50 60 47S32 39 18 45Z, line.cut 27 20 42 7, line.cut 27 31 28 3, line.cut 27 57 64, line.cut 27 66 50"
a11y = [
  "White text 4.5:1 at the palette’s light end",
  "The page’s only `h1`",
]
sources = [
  "layouts/partials/2_components/headlines/headline.html",
  "static/css/scss/components/_hero-palettes.scss",
  "static/css/scss/components/_banner-headline.scss",
  "layouts/partials/4_templates/header.html",
]
usedOn = [
  ["Tools", "/tools/"],
  ["Work", "/work/"],
  ["Contact", "/contact/"],
]

[[rules]]
  rule = "One sentence"
  alt = "A title with one line under it, not a paragraph."
  do = "path.on M0 0H120V60C100 54 84 68 60 64S20 54 0 62Z, line.cut 14 18 60 10, line.cut 14 36 74 4"
  dont = "path.on M0 0H120V72C100 66 84 78 60 76S20 66 0 74Z, line.cut 14 10 60 10, line.cut 14 28 90 4, line.cut 14 36 86 4, line.cut 14 44 90 4, line.cut 14 52 60 4"

[[rules]]
  rule = "One per page"
  alt = "One banner at the top, not a second one further down."
  do = "path.on M0 0H120V24C100 20 84 30 60 27S20 20 0 26Z, line 14 42 92, line 14 50 84, line 14 58 90, line 14 66 60"
  dont = "path.on M0 0H120V24C100 20 84 30 60 27S20 20 0 26Z, line 14 36 90, path.on M0 46H120V70C100 66 84 76 60 73S20 66 0 72Z"

[[rules]]
  rule = "The wave divides"
  alt = "A wave alone, not a wave with a line under it."
  do = "path.on M0 0H120V42C100 36 84 50 60 46S20 36 0 44Z, line 14 60 92, line 14 68 70"
  dont = "path.on M0 0H120V38C100 32 84 46 60 42S20 32 0 40Z, line.on 0 52 120 2, line 14 62 92, line 14 70 70"
+++

```toml
headline = "Made for Builders"
subtitle = "Open-source tools I've built for designers, developers and AI coding agents."
headerStyle = "small bg-dark hero-teal hero-pattern pattern-modules"
```
