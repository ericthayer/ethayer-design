+++
title = "Type · Pattern Library · Eric Thayer"
headline = "Type"
subtitle = "One typeface for reading, one for posters."
intro = "Set everything you read or press in DM Sans. Save Knockout for titles on the [poster cards](/patterns/poster-card/). Reach for one of these sizes before adding a new one."
description = "Type: One family for reading and interface, one for the poster art."
group = "Foundations"
weight = 2
art = "text.gray-900 16 55 42 Aa, text.on.display 70 55 46 Aa"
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
  why = "It tells people, search engines and screen readers what the page is."
  alt = "One large title over small headings, not two large titles."
  do = "panel 14 8 92 64, line.on 23 17 48 6, line 23 31 74, line 23 38 66, line.gray-700 23 47 28, line 23 55 74"
  dont = "panel 14 8 92 64, line.on 23 17 48 6, line 23 29 74, line 23 36 66, line.on 23 45 40 6, line 23 57 74"

[[rules]]
  rule = "Keep lines short"
  why = "Past about 72 characters, it’s easy to lose your place."
  alt = "Text in a narrow column, not across the full width."
  do = "panel 14 8 92 64, line.on 35 18 50, line.on 35 26 46, line.on 35 34 50, line.on 35 42 42, line.on 35 50 50, line.on 35 58 28"
  dont = "panel 14 8 92 64, line.on 18 18 84, line.on 18 26 84, line.on 18 34 84, line.on 18 42 84, line.on 18 50 84, line.on 18 58 50"

[[rules]]
  rule = "Balance headings"
  why = "One word left alone on a line looks like a mistake."
  alt = "Two heading lines of equal length, not one long and one tiny."
  do = "line.on 30 30 60 7, line.on 33 43 54 7"
  dont = "line.on 18 30 84 7, line.on 53 43 14 7"

[[tokenGroups]]
  title = "Type"
  group = "Type"
+++

```html
<h2 class="h3">Section heading</h2>
```
