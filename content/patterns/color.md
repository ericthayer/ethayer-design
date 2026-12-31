+++
title = "Color · Pattern Library · Eric Thayer"
headline = "Color"
description = "Color: Name the job a color does, then use the token for that job."
group = "Foundations"
weight = 1
art = "box.violet-600 0 0 40 40, pie.yellow-400 0 0 40 1, box.teal-700 40 0 40 40, pie.white 40 0 40 3, box.coral-500 80 0 40 40, pie.navy-900 80 0 40 2, box.yellow-400 0 40 40 40, pie.coral-500 0 40 40 2, box.white 40 40 40 40, dot.violet-600 60 60 20, box.navy-700 80 40 40 40, pie.cyan-300 80 40 40 4"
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
  alt = "A page with one violet part, not a page with four colors."
  do = "line 14 14 50 7, line 14 28 60, line 14 36 52, box 82 14 24 30, btn.on 14 52 34 14, box 82 50 24 16"
  dont = "line.coral-500 14 14 50 7, line 14 28 60, line 14 36 52, box.yellow-400 82 14 24 30, btn.violet-600 14 52 34 14, box.teal-700 82 50 24 16"

[[rules]]
  rule = "Muted, not faint"
  alt = "Dark gray text, not pale gray text."
  do = "text.gray-700 34 56 46 Aa"
  dont = "text.gray-400 34 56 46 Aa"

[[rules]]
  rule = "Go lighter on navy"
  alt = "Cyan on navy, not violet on navy."
  do = "box.navy-900 10 10 100 60, line.cyan-300 24 26 56 8, line.cyan-300 24 42 36 8"
  dont = "box.navy-900 10 10 100 60, line.violet-600 24 26 56 8, line.violet-600 24 42 36 8"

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
