+++
title = "Tabs · Pattern Library · Eric Thayer"
headline = "Tabs"
description = "Tabs: Switch between a few sets of the same kind of thing."
group = "Actions and navigation"
weight = 3
outputs = ["HTML", "example"]
art = "line.on 12 14 30 8, line.on 12 28 30 3, line 50 14 28 8, line 86 14 24 8, box 12 40 98 40"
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
  alt = "Three short tabs, not three that wrap."
  do = "line.on 14 22 24 8, line.on 14 34 24 3, line 48 22 24 8, line 82 22 24 8, box 14 46 92 26"
  dont = "line.on 6 14 34 8, line.on 6 25 28 8, line.on 6 36 34 3, line 44 14 34 8, line 44 25 24 8, line 82 14 32 8, line 82 25 30 8, box 6 48 108 24"

[[rules]]
  rule = "One set per page"
  alt = "One row of tabs, not two."
  do = "line.on 14 12 24 7, line.on 14 22 24 3, line 48 12 24 7, line 82 12 24 7, box 14 32 92 40"
  dont = "line.on 14 8 24 7, line.on 14 18 24 3, line 48 8 24 7, line 82 8 24 7, box 14 25 92 12, line.on 14 44 24 7, line.on 14 54 24 3, line 48 44 24 7, line 82 44 24 7, box 14 61 92 12"

[[rules]]
  rule = "Show comparisons together"
  alt = "Two things side by side, not one hidden behind a tab."
  do = "box.on 12 14 44 52, box.on 64 14 44 52, line.cut 20 24 22, line.cut 20 34 28, line.cut 72 24 22, line.cut 72 34 18"
  dont = "line.on 12 12 40 7, line.on 12 22 40 3, line.f2 64 12 40 7, box.on 12 32 96 38, line.cut 20 42 22, line.cut 20 52 28"
+++

```html
<tab-set label="Work">
  <div class="tab-set__slot" data-tab-list-slot></div>
  <section id="recent" class="tab-set__panel" data-tab-label="Recent">…</section>
  <section id="product" class="tab-set__panel" data-tab-label="Product">…</section>
</tab-set>
<script type="module" src="/js/tab-set/main.js?v=2"></script>
```
