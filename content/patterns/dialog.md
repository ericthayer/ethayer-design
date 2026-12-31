+++
title = "Dialog · Pattern Library · Eric Thayer"
headline = "Dialog"
subtitle = "Show something extra without leaving the page."
intro = "Use it for reference that people open on purpose, such as Credits. If everyone needs to see it, put it on the page."
description = "Dialog: Show something extra without leaving the page."
group = "Forms and dialogs"
weight = 2
creditsDialog = true
art = "box.gray-200 10 8 100 64 4, line 18 15 34, line 18 22 84, line 18 29 76, line 18 36 84, line 18 43 70, line 18 50 84, line 18 57 60, line 18 64 40, panel 30 18 60 44, line.gray-700 39 28 26, line 39 38 38, btn.on 39 47 18 8, cross.on 77 26 5"
a11y = [
  "Named by its title",
  "Escape closes, focus returns",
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
  rule = "Always show Close"
  why = "Not everyone knows about Escape or clicking outside."
  alt = "A dialog with a close button, not one without."
  do = "box.gray-200 0 0 120 80 0, panel 26 16 68 48, line.gray-700 35 26 26, line 35 35 50, line 35 41 36, btn.on 35 49 18 8, cross.on 81 24 5"
  dont = "box.gray-200 0 0 120 80 0, panel 26 16 68 48, line.gray-700 35 26 26, line 35 35 50, line 35 41 36, btn.on 35 49 18 8"

[[rules]]
  rule = "One at a time"
  why = "Stacked dialogs hide the way back. Link to a page."
  alt = "A single dialog, not one on top of another."
  do = "box.gray-200 0 0 120 80 0, panel 26 16 68 48, line.gray-700 35 26 26, line 35 35 50, line 35 41 36, btn.on 35 49 18 8, cross.on 81 24 5"
  dont = "box.gray-200 0 0 120 80 0, panel 14 8 68 46, line 23 17 26, box.gray-400 38 22 68 48 4, panel 40 24 66 46, line.gray-700 49 34 26, line 49 44 44, btn.on 49 55 18 8, cross.on 93 32 5"

[[rules]]
  rule = "Fill the phone"
  why = "A small box on a small screen wastes both."
  alt = "A dialog as big as the phone, not a small box inside it."
  do = "box 39 3 42 74 7, panel.on 42 7 36 66 5, line.gray-700 48 15 14, cross.on 68 13.5 4.5, line 48 28 24, line 48 35 20, line 48 42 24, line 48 49 14"
  dont = "box 39 3 42 74 7, box.gray-200 42 7 36 66 5, panel.on 47 26 26 28 3, line.gray-700 51 32 9, cross.on 65 31.5 3.5, line 51 41 17, line 51 47 12"
+++

```html
<button type="button" class="btn btn--secondary" data-credits-open>Open Credits</button>
```
