+++
title = "Main Menu · Pattern Library · Eric Thayer"
headline = "Main Menu"
subtitle = "Get to any main section from any page."
intro = "Use it for the main sections only. For sets of content within one page, use [tabs](/patterns/tabs/). To move between projects, use the [pager](/patterns/pager/)."
description = "Main Menu: get to any main section from any page."
group = "Actions and navigation"
weight = 2
outputs = ["HTML", "example"]
art = "panel 12 8 96 64, pie.on 12 8 21.3 3, pie.tint 33.3 8 21.3 1, pie.tint 12 29.3 21.3 2, pie.f2.on 33.3 29.3 21.3 4, pie.f2.on 12 50.6 21.3 2, pie.on 33.3 50.6 21.3 3, line.on 65 24 18 4, line.gray-700 65 33 26, line.gray-700 65 42 16, line.gray-700 65 51 22, cross.on 97 14 5"
a11y = [
  "Native `dialog`: Escape closes, focus returns",
  "`aria-current` on the current link",
  "Artwork pauses",
  "Works without a script",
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
  rule = "One word each"
  why = "Links are set very large, and all must fit on a phone."
  alt = "Five short links, not five long ones."
  do = "panel 14 8 92 64, line.on 26 18 24, line.on 26 27 18, line.on 26 36 22, line.on 26 45 28, line.on 26 54 24"
  dont = "panel 14 8 92 64, line.on 26 18 72, line.on 26 27 62, line.on 26 36 68, line.on 26 45 56, line.on 26 54 66"

[[rules]]
  rule = "Close replaces Menu"
  why = "People can close it without moving the pointer."
  alt = "Close where Menu was, not in another corner."
  do = "panel 8 18 50 44, line.on 41 25 10 1.4, line.on 41 29 10 1.4, panel 62 18 50 44, cross.on 99 24 6"
  dont = "panel 8 18 50 44, line.on 41 25 10 1.4, line.on 41 29 10 1.4, panel 62 18 50 44, cross.on 68 50 6"

[[rules]]
  rule = "Line up both edges"
  why = "Icons start at the left edge and the copyright ends at the right."
  alt = "Icons at the left edge and copyright at the right edge, not floating between."
  do = "panel 14 8 92 64, box.gray-200 22 16 76 34, dot.on 24.5 60 2.5, dot.on 32.5 60 2.5, dot.on 40.5 60 2.5, line.on 72 58 26, path.f1 M21.6 12h.8v56h-.8z, path.f1 M97.6 12h.8v56h-.8z"
  dont = "panel 14 8 92 64, box.gray-200 22 16 76 34, dot.on 24.5 60 2.5, dot.on 32.5 60 2.5, dot.on 40.5 60 2.5, line.on 53 58 26, path.f1 M21.6 12h.8v56h-.8z, path.f1 M97.6 12h.8v56h-.8z"

[[rules]]
  rule = "No artwork on phones"
  why = "The links need the whole screen."
  alt = "A phone filled with links, not one half filled with artwork."
  do = "panel 41 6 38 68 6, line.on 48 20 18, line.on 48 31 24, line.on 48 42 16, line.on 48 53 22"
  dont = "panel 41 6 38 68 6, pie.on 41 14 16 1, pie.on 41 30 16 4, pie.on 41 46 16 1, line.on 62 20 10, line.on 62 31 12, line.on 62 42 9, line.on 62 53 11"
+++

```toml
# config.toml
[[menu.main]]
  name = "Work"
  url = "/work/"
  weight = 2
```
