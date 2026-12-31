+++
title = "Dialog · Pattern Library · Eric Thayer"
headline = "Dialog"
description = "Dialog: Show something extra without leaving the page."
group = "Forms and dialogs"
weight = 2
creditsDialog = true
art = "line 8 10 40 6, line 8 24 104, line 8 33 96, line 8 42 104, line 8 51 90, line 8 60 100, line 8 69 70, box.cut 24 14 72 52 2, box.on 27 17 66 46 2, line.cut 34 26 30 6, line.cut 34 40 48, line.cut 34 49 36, cross.cut 81 23 6"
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
  alt = "A dialog with a close button, not one without."
  do = "box 0 0 120 80, box.on 22 14 76 52 2, line.cut 30 24 30 6, line.cut 30 40 52, cross.cut 84 22 7"
  dont = "box 0 0 120 80, box.on 22 14 76 52 2, line.cut 30 24 30 6, line.cut 30 40 52"

[[rules]]
  rule = "One at a time"
  alt = "A single dialog, not one on top of another."
  do = "box 0 0 120 80, box.on 22 14 76 52 2, line.cut 30 24 30 6, line.cut 30 40 52, cross.cut 84 22 7"
  dont = "box 0 0 120 80, box.on.f1 14 8 76 50 2, box.cut 37 23 72 50 2, box.on 40 26 66 44 2, line.cut 48 36 26 6, cross.cut 93 33 6"

[[rules]]
  rule = "Fill the phone"
  alt = "A dialog as big as the phone, not a small box inside it."
  do = "box 39 2 42 76 6, box.on 42 5 36 70 4, line.cut 47 14 14 6, cross.cut 68 13 6, line.cut 47 30 26, line.cut 47 39 22"
  dont = "box 39 2 42 76 6, box.on 46 26 28 28 2, line.cut 50 32 9, cross.cut 66 31 4, line.cut 50 42 18"
+++

```html
<button type="button" class="btn btn--secondary" data-credits-open>Open Credits</button>
```
