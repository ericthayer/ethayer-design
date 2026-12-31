+++
title = "Project Pager · Pattern Library · Eric Thayer"
headline = "Project Pager"
description = "Project Pager: Lead from one project to the next."
group = "Actions and navigation"
weight = 4
outputs = ["HTML", "example"]
art = "arrow.on 34 32 -20, arrow.on 86 32 20, line 12 54 14 6, line 28 54 14 6, line.on 44 54 32 6, line 78 54 14 6, line 94 54 14 6"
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
  alt = "The pager at the foot of a project, not at the top."
  do = "line 14 8 50 7, line 14 22 92, line 14 30 84, line 14 38 90, box.on 14 54 92 18, line.cut 20 61 24, line.cut 76 61 24"
  dont = "box.on 14 8 92 18, line.cut 20 15 24, line.cut 76 15 24, line 14 36 50 7, line 14 50 92, line 14 58 84, line 14 66 90"

[[rules]]
  rule = "Nothing above it"
  alt = "The pager alone, not under extra buttons."
  do = "line 14 14 92, line 14 22 70, box.on 14 48 92 20, line.cut 20 56 24, line.cut 76 56 24"
  dont = "line 14 8 92, btn.on 14 20 40 16, btn.on 62 20 40 16, box.on 14 48 92 20, line.cut 20 56 24, line.cut 76 56 24"

[[rules]]
  rule = "Twelve projects, tops"
  alt = "Eight wide segments, not two dozen slivers."
  do = "line 8 34 11 12, line 21.25 34 11 12, line.on 34.5 34 11 12, line 47.75 34 11 12, line 61 34 11 12, line 74.25 34 11 12, line 87.5 34 11 12, line 100.75 34 11 12"
  dont = "line 8 34 2.4 12, line 12.35 34 2.4 12, line 16.7 34 2.4 12, line 21.05 34 2.4 12, line 25.4 34 2.4 12, line 29.75 34 2.4 12, line.on 34.1 34 2.4 12, line 38.45 34 2.4 12, line 42.8 34 2.4 12, line 47.15 34 2.4 12, line 51.5 34 2.4 12, line 55.85 34 2.4 12, line 60.2 34 2.4 12, line 64.55 34 2.4 12, line 68.9 34 2.4 12, line 73.25 34 2.4 12, line 77.6 34 2.4 12, line 81.95 34 2.4 12, line 86.3 34 2.4 12, line 90.65 34 2.4 12, line 95 34 2.4 12, line 99.35 34 2.4 12, line 103.7 34 2.4 12, line 108.05 34 2.4 12"
+++

```go-html-template
{{ partial "2_components/case-study-pager.html" . }}
```
