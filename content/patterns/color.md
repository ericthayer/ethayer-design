+++
title = "Color · Pattern Library · Eric Thayer"
headline = "Color"
subtitle = "Name the job a color does, then use the token for that job."
description = "Color: Name the job a color does, then use the token for that job."
group = "Foundations"
weight = 1
use = [
  "Surfaces, text, links, focus rings, borders and buttons, through the theme tokens further down.",
  "One accent per project page, set by `color` in its front matter.",
]
avoid = [
  "Decoration that has no job. If you can’t name what a color is for, leave it out.",
  "White text on a project’s own color. About half of them fall short of 4.5:1.",
  "Telling two things apart by color alone.",
]
a11y = [
  "Text needs 4.5:1, or 3:1 from 24px. Lines and icons that carry meaning need 3:1.",
  "Check hover and focus colors too, not only the resting state.",
]
sources = [
  "static/css/scss/utilities/_tokens.scss",
]
usedOn = [
]

[[rules]]
  rule = "Theme tokens first."
  why = "A primitive is only for a job no theme token covers."

[[rules]]
  rule = "A new color takes two lines."
  why = "Add the primitive, then a theme token that names its job. Both go in `_tokens.scss`."

[[rules]]
  rule = "Muted text stops at `--color-text-muted`."
  why = "It is 6.8:1 on the page background. Lighter grays are for lines, not words."

[[rules]]
  rule = "Swap to the on-dark tokens over navy."
  why = "`--color-accent` is too dark there. Use `--color-accent-on-dark`."

[[tokenGroups]]
  title = "Surfaces"
  group = "Surfaces"

[[tokenGroups]]
  title = "Text"
  group = "Text"

[[tokenGroups]]
  title = "Actions"
  group = "Actions"

[[tokenGroups]]
  title = "Lines"
  group = "Lines"

[[tokenGroups]]
  title = "Primitives"
  group = "Color"
  layer = "Primitives"
  note = "Raw values. Reach for these last."
+++

```css
.note {
  background: var(--color-surface-tint);
  color: var(--color-text);
  border-top: 1px solid var(--color-border);
}
```
