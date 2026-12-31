+++
title = "Screenshot Plate · Pattern Library · Eric Thayer"
headline = "Screenshot Plate"
subtitle = "Show one screen up close, and say what to notice."
intro = "Use it on project pages as evidence: one screen or a short clip, with a caption beside it. To link to a project from another page, use a [screen tile](/patterns/screen-tile/)."
description = "Screenshot Plate: Show one screen or clip at full size, with a caption beside it."
group = "Projects"
weight = 3
outputs = ["HTML", "example"]
art = "pic.on 10 15 68 50, line.gray-700 86 20 22, line 86 29 24, line 86 36 20, line 86 43 23, line 86 50 12"
a11y = [
  "The caption is the alt text",
  "Video starts muted, never by itself",
]
sources = [
  "layouts/partials/2_components/case-study-plate.html",
  "layouts/partials/2_components/plate-detail.html",
  "static/css/scss/components/_case-study.scss",
  "static/css/case-editorial.css",
]
usedOn = [
  ["Merchants", "/clients/merchants/"],
  ["Token Map", "/work/token-map/"],
]

[[rules]]
  rule = "Alternate sides"
  why = "It happens by itself, and keeps a long page from feeling like a list."
  alt = "Captions right, then left, then right, not all on one side."
  do = "pic.on 14 7 48 19, line 70 13 32, line 70 19 22, pic.on 58 31 48 19, line 16 37 32, line 16 43 22, pic.on 14 55 48 19, line 70 61 32, line 70 67 22"
  dont = "pic.on 14 7 48 19, line 70 13 32, line 70 19 22, pic.on 14 31 48 19, line 70 37 32, line 70 43 22, pic.on 14 55 48 19, line 70 61 32, line 70 67 22"

[[rules]]
  rule = "One picture per point"
  why = "If two make the same point, keep the better one."
  alt = "One picture, not three of the same thing."
  do = "pic.on 28 17 64 46"
  dont = "pic.on 9 28 31 24, pic.on 44.5 28 31 24, pic.on 80 28 31 24"

[[rules]]
  rule = "Hide private details"
  why = "Check names, emails and client work before you export."
  alt = "Names covered, not readable."
  do = "panel 14 8 92 64, box.on 22 19 42 9 2, box.on 22 33 66 9 2, line 22 52 56, line 22 59 40"
  dont = "panel 14 8 92 64, text.on 22 27.5 9.5 Jo_Smith, text.on 22 41 9.5 jo@example.com, line 22 52 56, line 22 59 40"
+++

```toml
[[gallery]]
  src = "/images/clients/merchants-project.webp"
  alt = "A project page, led by the finished space with its location and size"
  width = 1280
  height = 720
```
