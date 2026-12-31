+++
title = "Space, Shape and Motion · Pattern Library · Eric Thayer"
headline = "Space, Shape and Motion"
subtitle = "Spacing, corners and timing that every part shares."
intro = "Use these steps for gaps, corners and transitions so new parts feel like they belong. If nothing fits, check the layout around it before adding a one-off value."
description = "Space, Shape and Motion: Spacing steps, corner sizes and timings that every part shares."
group = "Foundations"
weight = 3
art = "box.f3.on 12.5 50 8 8 1, box.f2.on 25.5 42 16 16 3, box.f1.on 46.5 34 24 24 5, box.on 75.5 26 32 32 8, line.gray-400 12.5 62 95 1"
a11y = [
  "44px targets",
  "No motion unless `prefers-reduced-motion` allows it",
]
sources = [
  "static/css/scss/utilities/_tokens.scss",
  "static/css/scss/components/_motion.scss",
]

[[rules]]
  rule = "Same gap throughout"
  why = "Uneven gaps suggest groups that aren’t there."
  alt = "Three blocks with equal gaps, not uneven ones."
  do = "panel 18 28 24 24, panel 48 28 24 24, panel 78 28 24 24, box.tint 42 28 6 24 0, box.tint 72 28 6 24 0"
  dont = "panel 12 28 24 24, panel 39 28 24 24, panel 84 28 24 24, box.tint 36 28 3 24 0, box.tint 63 28 21 24 0"

[[rules]]
  rule = "Bigger object, rounder corner"
  why = "2px for buttons, 6px for fields, 10px for photos."
  alt = "A square-cornered button and a rounded photo, not the reverse."
  do = "btn.on 16 32 30 14, panel 58 18 46 44 9, dot.on 90 31 4, path.on M65 54L76 35L85 47L90 41L98 54Z"
  dont = "box.on 16 32 30 14 7, line.white 23 37.5 16, pic.on 58 18 46 44"

[[rules]]
  rule = "44px to tap"
  why = "Smaller targets are easy to miss with a thumb."
  alt = "A target as big as a fingertip, not smaller than one."
  do = "box.on 40 20 40 40 5, dot.white.f2 60 40 15"
  dont = "dot.f2 60 40 15, box.on 55 35 10 10 2"

[[tokenGroups]]
  title = "Spacing"
  group = "Spacing"
  layer = "Primitives"

[[tokenGroups]]
  title = "Shape"
  group = "Shape"

[[tokenGroups]]
  title = "Motion"
  group = "Motion"
+++

```css
.panel { display: grid; gap: var(--space-4); border-radius: var(--radius-md); }

@media (prefers-reduced-motion: no-preference) {
  .panel { transition: translate var(--duration-base) var(--ease-out); }
}
```
