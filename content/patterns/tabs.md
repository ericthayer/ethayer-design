+++
title = "Tabs · Pattern Library · Eric Thayer"
headline = "Tabs"
subtitle = "Switch between a few sets of the same kind of thing."
description = "Tabs: Switch between a few sets of the same kind of thing."
group = "Actions and navigation"
weight = 3
outputs = ["HTML", "example"]
use = [
  "Two to four sets people look at one at a time, such as Recent, Product and Showcase.",
  "Sets worth linking to. Each tab has its own address, like `/work/#product`.",
]
avoid = [
  "Steps in an order. Use the process section.",
  "Content people compare side by side.",
  "Moving between pages. That is the menu’s job.",
]
a11y = [
  "Left and Right move between tabs and wrap around. Home and End go to the first and last.",
  "Each panel needs its own heading. Hide it with `sr-only` if the tab already says it.",
  "Without JavaScript the panels stack in order.",
]
sources = [
  "static/js/tab-set/element.js",
  "static/css/scss/components/_tab-set.scss",
]
usedOn = [
  ["Work", "/work/"],
]

[[rules]]
  rule = "One word per tab if you can."
  why = "The tabs are set large, and three have to fit on a phone."

[[rules]]
  rule = "Put the most useful set first."
  why = "It opens by default, and it is what people see without the script."

[[rules]]
  rule = "One set of tabs per page."
  why = "The address remembers one choice."
+++

```html
<tab-set label="Work">
  <div class="tab-set__slot" data-tab-list-slot></div>
  <section id="recent" class="tab-set__panel" data-tab-label="Recent">…</section>
  <section id="product" class="tab-set__panel" data-tab-label="Product">…</section>
</tab-set>
<script type="module" src="/js/tab-set/main.js?v=2"></script>
```
