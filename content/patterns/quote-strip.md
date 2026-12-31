+++
title = "Quote Strip · Pattern Library · Eric Thayer"
headline = "Quote Strip"
subtitle = "Let several people vouch for the work."
intro = "Use it for a handful of short testimonials. For one strong quote about one project, use a [pull quote](/patterns/pull-quote/) on that project’s page."
description = "Quote Strip: Let several people vouch for the work, one card at a time."
group = "Quotes"
weight = 1
outputs = ["HTML", "example"]
art = "panel -14 22 38 38 3, line 4 34 14, line 4 42 10, panel 96 22 38 38 3, line 103 34 20, line 103 42 20, panel 32 12 56 56 4, text.on 38 47 34 “, line.gray-700 40 40 38, line.gray-700 40 48 28, line 40 58 16"
a11y = [
  "A list first; it scrolls without motion",
  "Buttons do what dragging does",
]
sources = [
  "layouts/partials/3_modules/testimonial-arc.html",
  "static/js/photo-arc/element.js",
  "static/css/scss/components/_photo-arc.scss",
  "data/testimonials.toml",
]
usedOn = [
  ["Home", "/"],
]

[[rules]]
  rule = "Dark band"
  why = "The cards are light and need the contrast."
  alt = "Light cards on navy, not on white."
  do = "box.navy-900 0 14 120 52 0, panel 8 22 32 36 3, line 13 29 20, line 13 35 16, panel 44 22 32 36 3, line 49 29 20, line 49 35 16, panel 80 22 32 36 3, line 85 29 20, line 85 35 16"
  dont = "panel 8 22 32 36 3, line 13 29 20, line 13 35 16, panel 44 22 32 36 3, line 49 29 20, line 49 35 16, panel 80 22 32 36 3, line 85 29 20, line 85 35 16"

[[rules]]
  rule = "Short quotes"
  why = "About 160 characters fits. Get approval for any trim."
  alt = "A card with two lines, not one filled with text."
  do = "panel 34 12 52 56 4, line.on 42 24 36, line.on 42 32 24, line 42 56 16"
  dont = "panel 34 12 52 56 4, line.on 42 19.0 36, line.on 42 25.4 34, line.on 42 31.8 36, line.on 42 38.2 30, line.on 42 44.6 36, line.on 42 51.0 24, line 42 60 16"

[[rules]]
  rule = "One per page"
  why = "Two moving strips compete for attention."
  alt = "One strip, not two."
  do = "panel 14 8 92 64, line.gray-700 24 16 34 4, box.on 22 29 24 26 2, box.on 49 29 24 26 2, box.on 76 29 24 26 2, line 24 62 50"
  dont = "panel 14 8 92 64, box.on 22 15 24 22 2, box.on 49 15 24 22 2, box.on 76 15 24 22 2, box.on 22 43 24 22 2, box.on 49 43 24 22 2, box.on 76 43 24 22 2"
+++

```toml
# data/testimonials.toml
[[quotes]]
quote = "What they said, in their words."
name = "Their name"
role = "Job title, Company"
```
