+++
title = "Buttons · Pattern Library · Eric Thayer"
headline = "Buttons"
subtitle = "Show the next step, and how much it matters."
description = "Buttons: Show the next step, and how much it matters."
group = "Actions and navigation"
weight = 1
outputs = ["HTML", "example"]
use = [
  "**Primary:** the one next step in a region.",
  "**Secondary:** an alternative beside a primary, or the main action inside content.",
  "**Tertiary:** a “read more” link at the end of a block. The arrow points where it leads.",
  "**Large:** the action that ends a section.",
]
avoid = [
  "Two primaries side by side.",
  "A link inside a sentence. Underline it instead.",
  "A project’s accent color. Buttons are the same on every page.",
]
a11y = [
  "44px tall at least, 48px for large.",
  "If several buttons share a label, add the subject with `aria-label`, keeping the visible words first: “Full Story: CoBank”.",
  "Focus shows a 3px outline outside the button.",
]
sources = [
  "static/css/scss/elements/_buttons.scss",
  "static/css/scss/elements/_button-group.scss",
]
usedOn = [
  ["Home", "/"],
  ["About", "/about/"],
  ["Thank You", "/thank-you/"],
]

[[rules]]
  rule = "Name the result."
  why = "“View Resume” says more than “Learn More”. Use title case and two to four words."

[[rules]]
  rule = "Put the primary first."
  why = "It leads in the row and in the tab order."

[[rules]]
  rule = "Wrap neighbors in `.button-group`."
  why = "It sets the gap and wraps the row when space runs out."

[[rules]]
  rule = "Use `a` to go somewhere and `button` to do something."
  why = "They look the same here, but they behave differently for keyboards and screen readers."
+++

```html
<div class="button-group">
  <a class="btn" href="/resume/">View Resume</a>
  <a class="btn btn--secondary" href="/contact/">Hire Me</a>
</div>

<a class="btn btn--tertiary" href="/work/cobank-ds/">CoBank Design System</a>
```
