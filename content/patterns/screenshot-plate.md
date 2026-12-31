+++
title = "Screenshot Plate · Pattern Library · Eric Thayer"
headline = "Screenshot Plate"
description = "Screenshot Plate: Show one screen or clip at full size, with a caption beside it."
group = "Projects"
weight = 3
outputs = ["HTML", "example"]
art = "pic.on 8 14 72 52, line.on 87 22 26, line.on 87 32 22, line.on 87 42 25, line.on 87 52 14"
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
  alt = "Captions right, then left, then right, not all on one side."
  do = "pic.on 12 6 54 20, line 72 10 34, line 72 18 24, pic.on 54 30 54 20, line 12 34 34, line 12 42 24, pic.on 12 54 54 20, line 72 58 34, line 72 66 24"
  dont = "pic.on 12 6 54 20, line 72 10 34, line 72 18 24, pic.on 12 30 54 20, line 72 34 34, line 72 42 24, pic.on 12 54 54 20, line 72 58 34, line 72 66 24"

[[rules]]
  rule = "One picture per point"
  alt = "One picture, not three of the same thing."
  do = "pic.on 24 14 72 48"
  dont = "pic.on 6 24 34 26, pic.on 43 24 34 26, pic.on 80 24 34 26"

[[rules]]
  rule = "Hide private details"
  alt = "Names covered, not readable."
  do = "box 14 10 92 60 2, box.on 22 20 52 12, box.on 22 38 70 12, line 22 58 60"
  dont = "box 14 10 92 60 2, text.on 21 31 11 Jo_Smith, text.on 21 49 11 jo@example.com, line 22 58 60"
+++

```toml
[[gallery]]
  src = "/images/clients/merchants-project.webp"
  alt = "A project page, led by the finished space with its location and size"
  width = 1280
  height = 720
```
