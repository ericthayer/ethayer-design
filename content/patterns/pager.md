+++
title = "Project Pager · Pattern Library · Eric Thayer"
headline = "Project Pager"
subtitle = "Lead from one project to the next."
intro = "It closes every project page, so there’s always somewhere to go next. Leave it off pages that aren’t part of a series."
description = "Project Pager: Lead from one project to the next."
group = "Actions and navigation"
weight = 4
outputs = ["HTML", "example"]
art = "panel 14 8 92 64, line 24 18 72, line 24 25 60, arrow.on 40 42 -14, arrow.on 80 42 14, line 24 57 12, line 39 57 12, line.on 54 57 12, line 69 57 12, line 84 57 12"
a11y = [
  "A labeled `nav`, with `aria-current=\"page\"`",
  "Every segment is named",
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
  rule = "Last on the page"
  why = "Offer the next project once this one is finished."
  alt = "The pager at the foot of a project, not at the top."
  do = "panel 14 8 92 64, line.gray-700 24 17 36 4, line 24 27 72, line 24 34 64, line 24 41 70, box.on 14.5 54 91 17.5 0, arrow.white 34 62.5 -10, arrow.white 86 62.5 10"
  dont = "panel 14 8 92 64, box.on 14.5 8.5 91 17.5 0, arrow.white 34 17 -10, arrow.white 86 17 10, line.gray-700 24 36 36 4, line 24 46 72, line 24 53 64, line 24 60 70"

[[rules]]
  rule = "Nothing above it"
  why = "Extra buttons compete with the next project."
  alt = "The pager alone, not under extra buttons."
  do = "panel 14 8 92 64, line 24 18 72, line 24 25 60, box.on 14.5 54 91 17.5 0, arrow.white 34 62.5 -10, arrow.white 86 62.5 10"
  dont = "panel 14 8 92 64, line 24 16 72, btn.on 24 30 30 13, btn.on 60 30 30 13, box.on 14.5 54 91 17.5 0, arrow.white 34 62.5 -10, arrow.white 86 62.5 10"

[[rules]]
  rule = "Twelve projects, tops"
  why = "Past that, the segments are too thin to tap."
  alt = "Eight wide segments, not two dozen slivers."
  do = "line 11.25 37 10 6, line 23.75 37 10 6, line.on 36.25 37 10 6, line 48.75 37 10 6, line 61.25 37 10 6, line 73.75 37 10 6, line 86.25 37 10 6, line 98.75 37 10 6"
  dont = "line 15.2 37 2.2 6, line 19 37 2.2 6, line 22.8 37 2.2 6, line 26.6 37 2.2 6, line 30.4 37 2.2 6, line 34.2 37 2.2 6, line.on 38 37 2.2 6, line 41.8 37 2.2 6, line 45.6 37 2.2 6, line 49.4 37 2.2 6, line 53.2 37 2.2 6, line 57 37 2.2 6, line 60.8 37 2.2 6, line 64.6 37 2.2 6, line 68.4 37 2.2 6, line 72.2 37 2.2 6, line 76 37 2.2 6, line 79.8 37 2.2 6, line 83.6 37 2.2 6, line 87.4 37 2.2 6, line 91.2 37 2.2 6, line 95 37 2.2 6, line 98.8 37 2.2 6, line 102.6 37 2.2 6"
+++

```go-html-template
{{ partial "2_components/case-study-pager.html" . }}
```
