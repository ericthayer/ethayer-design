+++
title = "Dialog · Pattern Library · Eric Thayer"
headline = "Dialog"
subtitle = "Show something extra without leaving the page."
description = "Dialog: Show something extra without leaving the page."
group = "Forms and dialogs"
weight = 2
creditsDialog = true
use = [
  "Reference people open on purpose, then close, such as Credits.",
]
avoid = [
  "Anything a visitor must see. Put it on the page.",
  "Opening on its own.",
  "Forms, or content long enough to need its own address.",
]
a11y = [
  "The title names the dialog through `aria-labelledby`.",
  "Focus returns to the button that opened it.",
]
sources = [
  "static/js/credits/element.js",
  "layouts/partials/2_components/credits-dialog.html",
  "static/css/scss/components/_credits.scss",
  "data/credits.toml",
]
usedOn = [
  ["Versions", "/versions/"],
]

[live]
  label = "Open Credits"
  href = "/versions/?credits"

[[rules]]
  rule = "Use the native `dialog` element with `showModal()`."
  why = "The browser then handles focus, Escape and the page behind it."

[[rules]]
  rule = "Offer three ways out."
  why = "A visible Close button, Escape, and a click outside."

[[rules]]
  rule = "Never open a dialog from a dialog."
  why = "Link to a page instead, as Credits does with this library."

[[rules]]
  rule = "Fill the screen on phones."
  why = "A small box inside a small screen wastes both."
+++

```html
<button type="button" class="btn btn--secondary" data-credits-open>Open Credits</button>
```
