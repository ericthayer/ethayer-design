+++
title = "Project Pager · Pattern Library · Eric Thayer"
headline = "Project Pager"
subtitle = "Lead from one project to the next."
description = "Project Pager: Lead from one project to the next."
group = "Actions and navigation"
weight = 3
outputs = ["HTML", "example"]
use = [
  "The end of every project page. It is the default next step.",
]
avoid = [
  "Pages that aren’t in a series.",
  "Long lists. Past about 12 projects the segments get too thin to tap on a phone.",
]
a11y = [
  "It is a `nav` with its own label, and the current project has `aria-current=\"page\"`.",
  "Every segment holds the project’s name for screen readers.",
]
sources = [
  "layouts/partials/2_components/case-study-pager.html",
  "static/css/scss/components/_case-study.scss",
  "static/js/case-nav.js",
]
usedOn = [
  ["Slab16", "/work/slab16/"],
  ["Merchants", "/clients/merchants/"],
]

[[rules]]
  rule = "Don’t set the order here."
  why = "It follows `weight` in front matter, the same as the grid on Work."

[[rules]]
  rule = "Don’t add Resume and Contact buttons above it."
  why = "Add page-specific next steps with `next`, and only when there is one."
+++

```go-html-template
{{ partial "2_components/case-study-pager.html" . }}
```
