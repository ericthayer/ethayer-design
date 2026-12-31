+++
title = "Main Menu · Pattern Library · Eric Thayer"
headline = "Main Menu"
description = "Main Menu: get to any main section from any page."
group = "Actions and navigation"
weight = 2
outputs = ["HTML", "example"]
art = "pie.on 0 0 27 3, pie.on 27 0 27 1, pie.f2.on 0 27 27 2, pie.on 27 27 27 4, pie.on 0 54 27 1, pie.f2.on 27 54 27 3, line.on 66 20 26 7, line.on 66 33 34 7, line.on 66 46 22 7, line.on 66 59 30 7, cross.on 106 7 6"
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
  alt = "Five short links, not five long ones."
  do = "line.on 20 10 34 8, line.on 20 23 26 8, line.on 20 36 32 8, line.on 20 49 40 8, line.on 20 62 36 8"
  dont = "line.on 8 10 104 8, line.on 8 23 92 8, line.on 8 36 100 8, line.on 8 49 84 8, line.on 8 62 96 8"

[[rules]]
  rule = "Close replaces Menu"
  alt = "Close where Menu was, not in another corner."
  do = "box 6 16 50 48, line.on 40 23 10 2, line.on 40 28 10 2, box 64 16 50 48, cross.on 99 22 8"
  dont = "box 6 16 50 48, line.on 40 23 10 2, line.on 40 28 10 2, box 64 16 50 48, cross.on 70 50 8"

[[rules]]
  rule = "Line up both edges"
  alt = "Icons at the left edge and copyright at the right edge, not floating between."
  do = "box 14 8 92 40, dot.on 18 62 4, dot.on 30 62 4, dot.on 42 62 4, line.on 72 60 34, path.f1 M14 4h1v72h-1z, path.f1 M105 4h1v72h-1z"
  dont = "box 14 8 92 40, dot.on 18 62 4, dot.on 30 62 4, dot.on 42 62 4, line.on 54 60 34, path.f1 M14 4h1v72h-1z, path.f1 M105 4h1v72h-1z"

[[rules]]
  rule = "No artwork on phones"
  alt = "A phone filled with links, not one half filled with artwork."
  do = "box 41 4 38 72 5, line.on 47 18 20 6, line.on 47 30 26 6, line.on 47 42 18 6, line.on 47 54 24 6"
  dont = "box 41 4 38 72 5, pie.on 41 8 18 1, pie.on 41 26 18 3, pie.on 41 44 18 2, line.on 62 18 12, line.on 62 28 14, line.on 62 38 10, line.on 62 48 13"
+++

```toml
# config.toml
[[menu.main]]
  name = "Work"
  url = "/work/"
  weight = 2
```
