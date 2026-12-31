+++
title = "Space, Shape and Motion · Pattern Library · Eric Thayer"
headline = "Space, Shape and Motion"
subtitle = "Spacing steps, corner sizes and timings that every part shares."
description = "Space, Shape and Motion: Spacing steps, corner sizes and timings that every part shares."
group = "Foundations"
weight = 3
use = [
  "Gaps and padding, in steps of 4px.",
  "Space between page sections, with `--space-section`.",
  "Hover, open and close transitions.",
]
avoid = [
  "One-off values to nudge a layout into place. Check the parent’s gap first.",
  "Rounded corners on poster cards and screen tiles. They are square.",
  "Motion that delays reading or repeats on its own.",
]
a11y = [
  "Anything you tap is at least `--touch-target` (44px) tall.",
]
sources = [
  "static/css/scss/utilities/_tokens.scss",
  "static/css/scss/components/_motion.scss",
]
usedOn = [
]

[[rules]]
  rule = "Space with `gap`."
  why = "The parent owns the space between its children, so nothing needs a last-child fix."

[[rules]]
  rule = "Match the corner to the object."
  why = "2px for buttons, 6px for form fields, 10px for photos and screenshots."

[[rules]]
  rule = "Quick for hover, slower for layout."
  why = "`--duration-fast` for color, `--duration-slow` for things that travel."

[[rules]]
  rule = "Write motion inside `prefers-reduced-motion: no-preference`."
  why = "Then no motion is the default, not an exception to remember."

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

[[tokenGroups]]
  title = "Layout"
  group = "Layout"
+++

```css
.panel { display: grid; gap: var(--space-4); border-radius: var(--radius-md); }

@media (prefers-reduced-motion: no-preference) {
  .panel { transition: translate var(--duration-base) var(--ease-out); }
}
```
