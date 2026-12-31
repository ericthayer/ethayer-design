+++
title = "Type · Pattern Library · Eric Thayer"
headline = "Type"
description = "Type: One family for reading and interface, one for the poster art."
group = "Foundations"
weight = 2
art = "text.on 9 57 48 Aa, text.on.display 70 57 52 Aa"
a11y = [
  "Sizes in rem or em",
  "No skipped heading levels",
]
sources = [
  "static/css/scss/utilities/_tokens.scss",
  "static/css/scss/base/_typography.scss",
]

[[rules]]
  rule = "One h1"
  alt = "One large title over small headings, not two large titles."
  do = "line.on 14 12 74 12, line 14 32 92, line 14 40 84, line 14 50 40 6, line 14 62 92"
  dont = "line.on 14 12 74 12, line 14 30 92, line.on 14 42 60 12, line 14 62 92"

[[rules]]
  rule = "Keep lines short"
  alt = "Text in a narrow column, not across the full width."
  do = "line.on 30 16 60, line.on 30 25 56, line.on 30 34 60, line.on 30 43 52, line.on 30 52 60, line.on 30 61 34"
  dont = "line.on 0 16 120, line.on 0 25 120, line.on 0 34 120, line.on 0 43 120, line.on 0 52 120, line.on 0 61 70"

[[rules]]
  rule = "Balance headings"
  alt = "Two heading lines of equal length, not one long and one tiny."
  do = "line.on 20 24 78 12, line.on 20 44 70 12"
  dont = "line.on 8 24 104 12, line.on 8 44 18 12"

[[tokenGroups]]
  title = "Type"
  group = "Type"
+++

```html
<h2 class="h3">Section heading</h2>
```
