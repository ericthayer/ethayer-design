+++
title = "Color · Pattern Library · Eric Thayer"
headline = "Color"
subtitle = "Pick a color by the job it does."
intro = "Every color here is named for its job, such as text, links or borders. Find the job, then use that token. If you can’t name the job, you probably don’t need the color."
description = "Color: Name the job a color does, then use the token for that job."
group = "Foundations"
weight = 1
art = "box.on 22 15 23 23 4, box.f1.on 49 15 23 23 4, box.tint 76 15 23 23 4, box.gray-900 22 42 23 23 4, box 49 42 23 23 4, panel 76 42 23 23 4"
a11y = [
  "Text 4.5:1",
  "Large text, icons and lines 3:1",
  "Check hover and focus too",
]
sources = [
  "static/css/scss/utilities/_tokens.scss",
]

[[rules]]
  rule = "One accent per page"
  why = "When everything stands out, nothing does."
  alt = "A page with one violet part, not a page with four colors."
  do = "panel 14 8 92 64, line.gray-700 23 18 40 4, line 23 29 46, line 23 36 38, btn.on 23 52 24 11, box.gray-200 78 17 20 24, box.gray-200 78 46 20 17"
  dont = "panel 14 8 92 64, line.coral-500 23 18 40 4, line 23 29 46, line 23 36 38, btn.violet-600 23 52 24 11, box.yellow-400 78 17 20 24, box.teal-700 78 46 20 17"

[[rules]]
  rule = "Muted, not faint"
  why = "Pale gray is for lines. Words need more contrast."
  alt = "Dark gray text, not pale gray text."
  do = "panel 24 16 72 48, text.mid.gray-700 60 53 36 Aa"
  dont = "panel 24 16 72 48, text.mid.gray-400 60 53 36 Aa"

[[rules]]
  rule = "Go lighter on navy"
  why = "Violet is too dark to read there. Cyan isn’t."
  alt = "Cyan on navy, not violet on navy."
  do = "box.navy-900 24 16 72 48 4, line.cyan-300 34 31 46 5, line.cyan-300 34 43 30 5"
  dont = "box.navy-900 24 16 72 48 4, line.violet-600 34 31 46 5, line.violet-600 34 43 30 5"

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
  title = "All Colors"
  tucked = true # inside Build It: a theme token comes first
  group = "Color"
  layer = "Primitives"
+++

```css
.note {
  background: var(--color-surface-tint);
  color: var(--color-text);
  border-top: 1px solid var(--color-border);
}
```
