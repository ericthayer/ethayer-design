+++
title = "Pull Quote · Pattern Library · Eric Thayer"
headline = "Pull Quote"
subtitle = "Close a project page on one line worth remembering."
description = "Pull Quote: Close a project page on one line worth remembering."
group = "Quotes"
weight = 2
outputs = ["HTML", "example"]
use = [
  "A testimonial about this project, with `quoteBy`.",
  "The lesson you would keep, with `lesson`, when there is no testimonial.",
]
avoid = [
  "Repeating a sentence from the page.",
  "Several quotes at once. Use the quote strip.",
]
a11y = [
  "A testimonial is a `blockquote` with its source in a `figcaption`.",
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
  rule = "One per page."
  why = "If both are set, the testimonial wins."

[[rules]]
  rule = "Two sentences at most."
  why = "It is set very large."

[[rules]]
  rule = "Quote by name, not by pasting."
  why = "`quoteBy` pulls the approved wording from one file."
+++

```toml
quoteBy = "Matt Timmons"  # a name from data/testimonials.toml
# or
lesson = "Test with the messiest real input first."
```
