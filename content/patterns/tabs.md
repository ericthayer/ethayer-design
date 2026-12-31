+++
title = "Tabs · Pattern Library · Eric Thayer"
headline = "Tabs"
subtitle = "Switch between sets of the same kind of thing."
intro = "Use tabs for two to four sets that people view one at a time. For steps in order, use a [process section](/patterns/process-section/). For moving between pages, use the [main menu](/patterns/main-menu/)."
description = "Tabs: Switch between a few sets of the same kind of thing."
group = "Actions and navigation"
weight = 3
outputs = ["HTML", "example"]
art = "line.on 16 14 20 4, line.on 14 22 24 1.4, line 50 14 20 4, line 84 14 18 4, panel 14 28 92 42, line.gray-700 24 38 34, line 24 47 70, line 24 54 58"
a11y = [
  "Arrow keys, Home and End",
  "A heading in every panel",
  "Stacks without a script",
]
sources = [
  "static/js/tab-set/element.js",
  "static/css/scss/components/_tab-set.scss",
]
usedOn = [
  ["Work", "/work/"],
]

[[rules]]
  rule = "One word each"
  why = "Tabs are large, and three have to fit on a phone."
  alt = "Three short tabs, not three that wrap."
  do = "line.on 16 18 18 4, line.on 14 26 22 1.4, line 48 18 18 4, line 80 18 18 4, panel 14 32 92 34, line 24 42 70, line 24 49 52"
  dont = "line.on 10 12 28 4, line.on 10 18 20 4, line.on 10 26 30 1.4, line 46 12 28 4, line 46 18 18 4, line 82 12 28 4, line 82 18 22 4, panel 10 32 100 34, line 20 42 78, line 20 49 58"

[[rules]]
  rule = "One set per page"
  why = "The page address can only remember one choice."
  alt = "One row of tabs, not two."
  do = "line.on 16 14 18 4, line.on 14 22 22 1.4, line 48 14 18 4, line 80 14 18 4, panel 14 28 92 42, line 24 38 70, line 24 45 58, line 24 52 66"
  dont = "line.on 16 8 18 4, line.on 14 15 22 1.4, line 48 8 18 4, line 80 8 18 4, panel 14 20 92 16, line 24 27 60, line.on 16 44 18 4, line.on 14 51 22 1.4, line 48 44 18 4, line 80 44 18 4, panel 14 56 92 16, line 24 63 60"

[[rules]]
  rule = "Show comparisons together"
  why = "People can’t compare what they can’t see."
  alt = "Two things side by side, not one hidden behind a tab."
  do = "panel 14 16 43 48, line.on 22 25 22 4, line 22 36 27, line 22 43 20, line 22 50 25, panel 63 16 43 48, line.on 71 25 22 4, line 71 36 27, line 71 43 20, line 71 50 25"
  dont = "line.on 16 12 20 4, line.on 14 20 24 1.4, line.f1 50 12 20 4, panel 14 27 92 40, line.on 24 36 24 4, line 24 47 70, line 24 54 54"
+++

```html
<tab-set label="Work">
  <div class="tab-set__slot" data-tab-list-slot></div>
  <section id="recent" class="tab-set__panel" data-tab-label="Recent">…</section>
  <section id="product" class="tab-set__panel" data-tab-label="Product">…</section>
</tab-set>
<script type="module" src="/js/tab-set/main.js?v=2"></script>
```
