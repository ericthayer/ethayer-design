+++
title = "Page Banner · Pattern Library · Eric Thayer"
headline = "Page Banner"
subtitle = "Open a page with its title and what it’s about."
intro = "Use it at the top of every page except Home and Resume. If the introduction needs more than a sentence, put the rest in the page below."
description = "Page Banner: Open an inner page with its title and one line on what it holds."
group = "Page"
weight = 1
outputs = ["HTML", "example"]
art = "panel 24 9 72 62, path.on M28 9H92a4 4 0 0 1 4 4V36C84 32 75 41 60 39S36 32 24 37V13a4 4 0 0 1 4-4Z, line.white 33 17 34 5, line.white 33 26 22, line 33 48 54, line 33 55 46, line 33 62 30"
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
  why = "It should be read at a glance. Details go below."
  alt = "A title with one line under it, not a paragraph."
  do = "panel 24 9 72 62, path.on M28 9H92a4 4 0 0 1 4 4V36C84 32 75 41 60 39S36 32 24 37V13a4 4 0 0 1 4-4Z, line.white 33 17 34 5, line.white 33 26 44, line 33 48 54, line 33 55 46, line 33 62 30"
  dont = "panel 24 9 72 62, path.on M28 9H92a4 4 0 0 1 4 4V52C84 48 75 57 60 55S36 48 24 53V13a4 4 0 0 1 4-4Z, line.white 33 15 34 5, line.white 33 24 54, line.white 33 30 50, line.white 33 36 54, line.white 33 42 28, line 33 61 54"

[[rules]]
  rule = "One per page"
  why = "A second banner looks like a new page has started."
  alt = "One banner at the top, not a second one further down."
  do = "panel 24 9 72 62, path.on M28 9H92a4 4 0 0 1 4 4V25C84 21 75 29 60 27S36 21 24 26V13a4 4 0 0 1 4-4Z, line 33 35 54, line 33 42 46, line 33 49 54, line 33 56 50, line 33 63 30"
  dont = "panel 24 9 72 62, path.on M28 9H92a4 4 0 0 1 4 4V25C84 21 75 29 60 27S36 21 24 26V13a4 4 0 0 1 4-4Z, line 33 33 54, path.on M24 42H96V56C84 52 75 60 60 58S36 52 24 57Z, line 33 62 40"

[[rules]]
  rule = "The wave divides"
  why = "It already separates the banner from the page."
  alt = "A wave alone, not a wave with a line under it."
  do = "panel 24 9 72 62, path.on M28 9H92a4 4 0 0 1 4 4V36C84 32 75 41 60 39S36 32 24 37V13a4 4 0 0 1 4-4Z, line 33 48 54, line 33 55 46, line 33 62 30"
  dont = "panel 24 9 72 62, path.on M28 9H92a4 4 0 0 1 4 4V34C84 30 75 39 60 37S36 30 24 35V13a4 4 0 0 1 4-4Z, line.on 24 44 72 1.4, line 33 50 54, line 33 57 46, line 33 64 30"
+++

```toml
headline = "Made for Builders"
subtitle = "Open-source tools I've built for designers, developers and AI coding agents."
headerStyle = "small bg-dark hero-teal hero-pattern pattern-modules"
```
