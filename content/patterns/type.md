+++
title = "Type · Pattern Library · Eric Thayer"
headline = "Type"
subtitle = "One family for reading and interface, one for the poster art."
description = "Type: One family for reading and interface, one for the poster art."
group = "Foundations"
weight = 2
use = [
  "DM Sans for headings, body copy, labels and buttons.",
  "Knockout for titles on the Swiss-style poster cards.",
  "`--text-hero` for the page title in a banner, and `--text-heading` for section headings.",
]
avoid = [
  "Knockout in a heading, button or label.",
  "A new font size when a heading level or a type token is close.",
  "All capitals for anything longer than a short label.",
]
a11y = [
  "Size text in rem or em so it follows the reader’s browser setting.",
]
sources = [
  "static/css/scss/utilities/_tokens.scss",
  "static/css/scss/base/_typography.scss",
]
usedOn = [
]

[[rules]]
  rule = "One `h1` per page, and no skipped levels."
  why = "Use `.h3` or `.h4` to change how a heading looks without changing its level."

[[rules]]
  rule = "Let line height follow size."
  why = "`--leading` tightens as text grows. Set it on the text element, not its wrapper."

[[rules]]
  rule = "Keep running text under 72 characters a line."
  why = "`p` does this already. Don’t remove its `max-width`."

[[rules]]
  rule = "Balance headings, tidy paragraphs."
  why = "`text-wrap: balance` for titles, `pretty` for running text."

[[tokenGroups]]
  title = "Type tokens"
  group = "Type"
+++

```html
<h2 class="h3">Section heading</h2>
```
