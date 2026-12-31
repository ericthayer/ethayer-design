+++
title = "Pull Quote · Pattern Library · Eric Thayer"
headline = "Pull Quote"
description = "Pull Quote: Close a project page on one line worth remembering."
group = "Quotes"
weight = 2
outputs = ["HTML", "example"]
art = "text.on 12 74 92 “, line.on 60 24 50 9, line.on 60 40 44 9, line.on 60 58 26 4"
a11y = [
  "`blockquote`, with its source in `figcaption`",
]
sources = [
  "layouts/partials/2_components/case-study-quote.html",
  "layouts/partials/3_modules/case-study.html",
  "static/css/scss/components/_case-study.scss",
]
usedOn = [
  ["CoBank Design System", "/work/cobank-ds/"],
  ["Solving UX", "/work/solving-ux/"],
]

[[rules]]
  rule = "One per page"
  alt = "One quote, not two."
  do = "line 14 10 92, line 14 18 84, line.on 14 34 84 9, line.on 14 48 60 9, line 14 68 30"
  dont = "line.on 14 10 84 9, line.on 14 24 60 9, line 14 38 92, line.on 14 48 84 9, line.on 14 62 60 9"

[[rules]]
  rule = "Two sentences, tops"
  alt = "Two large lines, not five."
  do = "line.on 14 24 92 10, line.on 14 42 64 10"
  dont = "line.on 14 8 92 10, line.on 14 22 88 10, line.on 14 36 92 10, line.on 14 50 80 10, line.on 14 64 56 10"

[[rules]]
  rule = "Say something new"
  alt = "A line that appears once, not one copied from the page above."
  do = "line 14 10 92, line 14 18 84, line 14 26 90, line.on 14 44 84 9, line.on 14 58 50 9"
  dont = "line 14 10 92, line.on 14 18 84, line.on 14 26 50, line.on 14 44 84 9, line.on 14 58 50 9"
+++

```toml
quoteBy = "Matt Timmons"  # a name from data/testimonials.toml
# or
lesson = "Test with the messiest real input first."
```
