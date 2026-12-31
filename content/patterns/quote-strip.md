+++
title = "Quote Strip · Pattern Library · Eric Thayer"
headline = "Quote Strip"
subtitle = "Let several people vouch for the work, one card at a time."
description = "Quote Strip: Let several people vouch for the work, one card at a time."
group = "Quotes"
weight = 1
outputs = ["HTML", "example"]
use = [
  "Testimonials on Home, once.",
  "Short quotes, up to about 160 characters.",
]
avoid = [
  "One strong quote about one project. Use a pull quote on that page.",
  "Projects, posts or anything people need to scan. Hidden cards get missed.",
]
a11y = [
  "The cards are a real list first. With reduced motion or no WebGL, that list scrolls sideways instead.",
  "Previous and Next buttons do everything dragging does, and changes are announced.",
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
  rule = "Get the person’s approval for the exact words."
  why = "That includes trims."

[[rules]]
  rule = "One moving strip per page."
  why = "Two compete for attention."

[[rules]]
  rule = "Keep it on a dark band."
  why = "The cards are light and need the contrast."
+++

```toml
# data/testimonials.toml
[[quotes]]
quote = "What they said, in their words."
name = "Their name"
role = "Job title, Company"
```
