+++
title = "Screenshot Plate · Pattern Library · Eric Thayer"
headline = "Screenshot Plate"
subtitle = "Show one screen or clip at full size, with a caption beside it."
description = "Screenshot Plate: Show one screen or clip at full size, with a caption beside it."
group = "Projects"
weight = 3
outputs = ["HTML", "example"]
use = [
  "Evidence on a project page: a screen, or a short clip of it working.",
  "One idea per picture. The caption says what to notice.",
]
avoid = [
  "Decoration between sections.",
  "Two pictures that make the same point. Keep the better one.",
  "Clips that need sound.",
]
a11y = [
  "Video never plays on its own. It has controls and starts muted.",
  "A side picture is decorative unless you give it `sliceAlt`. Then phones and screen readers get it too.",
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
  rule = "The first plate goes above the process section, the rest below."
  why = "They alternate sides on their own. Don’t set a side by hand."

[[rules]]
  rule = "Save at 1280 × 720 as WebP."
  why = "Always give `width` and `height` if yours differs, so the page doesn’t jump."

[[rules]]
  rule = "Write the caption for someone who can’t see the picture."
  why = "The same text is its alt text."

[[rules]]
  rule = "Take private details out before you export."
  why = "Check for names, email addresses, client work and file paths."
+++

```toml
[[gallery]]
  src = "/images/clients/merchants-project.webp"
  alt = "A project page, led by the finished space with its location and size"
  width = 1280
  height = 720
```
