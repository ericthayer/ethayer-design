+++
title = "Page Banner · Pattern Library · Eric Thayer"
headline = "Page Banner"
subtitle = "Open an inner page with its title and one line on what it holds."
description = "Page Banner: Open an inner page with its title and one line on what it holds."
group = "Page"
weight = 1
outputs = ["HTML", "example"]
use = [
  "The top of every page except Home and Resume, which use the plain bar.",
  "A title and one sentence. A pair of buttons only when the page is mostly a doorway, as on About.",
]
avoid = [
  "A second banner further down a page.",
  "A paragraph of introduction. Start the page with it instead.",
]
a11y = [
  "White text on the light end of every palette is at least 4.5:1. Check any new palette there.",
  "The title is the page’s only `h1`.",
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
  rule = "Choose a palette in front matter."
  why = "Graphite for project pages. Teal, ember, forest and cobalt each belong to one main page."

[[rules]]
  rule = "Add a drawing only if it says something about the page."
  why = "`hero-pattern` with a `pattern-` name turns one on."

[[rules]]
  rule = "The wave at the bottom is automatic."
  why = "Don’t add a divider under it."

[[rules]]
  rule = "A brand palette needs a brand."
  why = "CoBank and Health Scholars have their own, taken from their products."
+++

```toml
headline = "Made for Builders"
subtitle = "Open-source tools I've built for designers, developers and AI coding agents."
headerStyle = "small bg-dark hero-teal hero-pattern pattern-modules"
```
