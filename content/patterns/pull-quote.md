+++
title = "Pull Quote · Pattern Library · Eric Thayer"
headline = "Pull Quote"
subtitle = "End a project on one line worth remembering."
intro = "Use a testimonial if you have one, or the lesson you’d keep if you don’t. To show several quotes together, use the [quote strip](/patterns/quote-strip/)."
description = "Pull Quote: Close a project page on one line worth remembering."
group = "Quotes"
weight = 2
outputs = ["HTML", "example"]
art = "text.on 14 68 76 “, line.gray-900 58 26 46 6, line.gray-900 58 38 38 6, line 58 52 22"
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
  why = "A second quote makes both easier to forget."
  alt = "One quote, not two."
  do = "panel 14 8 92 64, line 24 17 72, line 24 24 60, line.on 24 34 68 6, line.on 24 44 46 6, line 24 59 26"
  dont = "panel 14 8 92 64, line.on 24 15 68 6, line.on 24 25 46 6, line 24 39 72, line.on 24 49 68 6, line.on 24 59 46 6"

[[rules]]
  rule = "Two sentences, tops"
  why = "It’s set very large, so long quotes fill the screen."
  alt = "Two large lines, not five."
  do = "panel 14 8 92 64, line.on 24 30 70 6, line.on 24 42 48 6"
  dont = "panel 14 8 92 64, line.on 24 15 72 6, line.on 24 26 66 6, line.on 24 37 72 6, line.on 24 48 60 6, line.on 24 59 40 6"

[[rules]]
  rule = "Say something new"
  why = "A repeated line wastes the biggest type on the page."
  alt = "A line that appears once, not one copied from the page above."
  do = "panel 14 8 92 64, line 24 17.0 72, line 24 23.5 64, line 24 30.0 70, line.on 24 45 64 6, line.on 24 55 38 6"
  dont = "panel 14 8 92 64, line 24 17.0 72, line.on 24 23.5 64, line.on 24 30 38, line.on 24 45 64 6, line.on 24 55 38 6"
+++

```toml
quoteBy = "Matt Timmons"  # a name from data/testimonials.toml
# or
lesson = "Test with the messiest real input first."
```
