+++
title = "Quote Strip · Pattern Library · Eric Thayer"
headline = "Quote Strip"
description = "Quote Strip: Let several people vouch for the work, one card at a time."
group = "Quotes"
weight = 1
outputs = ["HTML", "example"]
art = "box.f2.on -10 24 34 40 3, box.on 30 14 60 54 3, box.f2.on 96 24 34 40 3, text.cut 37 46 40 “, line.cut 38 42 42, line.cut 38 51 30"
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
  alt = "Light cards on navy, not on white."
  do = "box.navy-700 0 10 120 60, box.white 8 20 32 40 2, box.white 44 20 32 40 2, box.white 80 20 32 40 2, line.gray-400 13 28 20, line.gray-400 13 36 16, line.gray-400 49 28 20, line.gray-400 49 36 16, line.gray-400 85 28 20, line.gray-400 85 36 16"
  dont = "box.white 8 20 32 40 2, box.white 44 20 32 40 2, box.white 80 20 32 40 2, line.gray-400 13 28 20, line.gray-400 13 36 16, line.gray-400 49 28 20, line.gray-400 49 36 16, line.gray-400 85 28 20, line.gray-400 85 36 16"

[[rules]]
  rule = "Short quotes"
  alt = "A card with two lines, not one filled with text."
  do = "box.on 32 10 56 60 3, line.cut 40 22 40, line.cut 40 31 28, line.cut 40 56 20 3"
  dont = "box.on 32 10 56 60 3, line.cut 40 16 40 3, line.cut 40 23 38 3, line.cut 40 30 40 3, line.cut 40 37 36 3, line.cut 40 44 40 3, line.cut 40 51 34 3, line.cut 40 58 40 3"

[[rules]]
  rule = "One per page"
  alt = "One strip, not two."
  do = "line 14 8 60 6, box.on 8 24 32 34 2, box.on 44 24 32 34 2, box.on 80 24 32 34 2, line 14 68 80"
  dont = "box.on 8 6 32 30 2, box.on 44 6 32 30 2, box.on 80 6 32 30 2, box.on 8 44 32 30 2, box.on 44 44 32 30 2, box.on 80 44 32 30 2"
+++

```toml
# data/testimonials.toml
[[quotes]]
quote = "What they said, in their words."
name = "Their name"
role = "Job title, Company"
```
