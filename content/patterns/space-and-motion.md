+++
title = "Space, Shape and Motion · Pattern Library · Eric Thayer"
headline = "Space, Shape and Motion"
description = "Space, Shape and Motion: Spacing steps, corner sizes and timings that every part shares."
group = "Foundations"
weight = 3
art = "box.on 10 60 8 8, box.on 24 52 16 16 2, box.on 46 40 26 28 5, box.on 78 26 32 42 10"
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
  alt = "Three blocks with equal gaps, not uneven ones."
  do = "box.on 14 26 26 28, box.on 47 26 26 28, box.on 80 26 26 28"
  dont = "box.on 8 26 26 28, box.on 38 26 26 28, box.on 86 26 26 28"

[[rules]]
  rule = "Bigger object, rounder corner"
  alt = "A square-cornered button and a rounded photo, not the reverse."
  do = "btn.on 12 32 36 16, box.on 60 14 48 52 10, dot.cut 94 30 6, path.cut M66 58L78 34L88 48L93 42L103 58Z"
  dont = "box.on 12 32 36 16 8, box.cut 21 38 18 4, pic.on 60 14 48 52"

[[rules]]
  rule = "44px to tap"
  alt = "A target as big as a fingertip, not smaller than one."
  do = "box.on 38 18 44 44 4, dot.f2.white 60 40 17"
  dont = "dot.f2 60 40 17, box.on 54 34 12 12 2"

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
