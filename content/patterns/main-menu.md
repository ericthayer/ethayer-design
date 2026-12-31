+++
title = "Main Menu · Pattern Library · Eric Thayer"
headline = "Main Menu"
subtitle = "Get to any main section from any page."
description = "Main Menu: get to any main section from any page."
group = "Actions and navigation"
weight = 2
outputs = ["HTML", "example"]
exampleNote = "Open the menu to try it, then switch to Phone and open it again."
use = [
  "The main sections of the site, on every page and at every screen size.",
  "Email and social links, repeated at the foot of the panel.",
]
avoid = [
  "Sets of content within a page. Use tabs.",
  "Going from one project to the next. That is the pager’s job.",
  "Every page on the site. Link the rest from the section they belong to.",
]
a11y = [
  "It is a native `dialog`: focus stays inside, Escape closes it, and focus returns to the Menu button.",
  "The current section has `aria-current` as well as a dot.",
  "The artwork is decorative and has a pause button. With reduced motion it stays still.",
  "Without JavaScript, Menu is a native disclosure that opens the same links.",
]
sources = [
  "layouts/partials/2_components/menus/main-menu.html",
  "static/js/site-menu/desktop.js",
  "static/js/site-menu/desktop.css",
  "static/js/site-menu/art.js",
  "static/js/site-menu/art.css",
]
usedOn = [
  ["Home", "/"],
  ["Work", "/work/"],
  ["Contact", "/contact/"],
]

[[rules]]
  rule = "Use one word per link, and six links at most."
  why = "They are set very large, and all of them should fit on a phone without scrolling."

[[rules]]
  rule = "Keep Close exactly where Menu was."
  why = "Whoever opened the menu can close it without moving. If you change one button’s size or type, change the other."

[[rules]]
  rule = "Hold the logo still."
  why = "It keeps its place while the panel opens, so people know they haven’t left the page."

[[rules]]
  rule = "Line the panel’s foot up with both edges."
  why = "Icons start at the left edge and the copyright ends at the right. When they don’t fit in one row, both start at the left."

[[rules]]
  rule = "Edit the site footer, not a copy."
  why = "The panel takes its icons and copyright from the footer when the page loads."

[[rules]]
  rule = "Leave the artwork off phones."
  why = "The links need the whole screen there. It appears from 48em, beside the panel."
+++

Links come from `config.toml`, in order of `weight`. There is nothing to change in the template.

```toml
[[menu.main]]
  name = "Work"
  url = "/work/"
  weight = 2
```
