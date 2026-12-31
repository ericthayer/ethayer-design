+++
title = "Screen Tile · Pattern Library · Eric Thayer"
headline = "Screen Tile"
subtitle = "Show a real screen from a project."
intro = "Use it when a screen explains the work faster than a title. If the picture needs a caption or a closer look, use a [screenshot plate](/patterns/screenshot-plate/)."
description = "Screen Tile: Show a real screen from a project, with its name below."
group = "Projects"
weight = 2
outputs = ["HTML", "example"]
art = "pic 13 9 28 21, line 13 32 16, pic.on 46 9 28 21, line.on 46 32 20, pic 79 9 28 21, line 79 32 14, pic 13 42 28 21, line 13 65 20, pic 46 42 28 21, line 46 65 14, pic 79 42 28 21, line 79 65 16"
a11y = [
  "The name is the link",
  "The picture is silent",
]
sources = [
  "layouts/partials/2_components/bento-tile.html",
  "layouts/partials/3_modules/project-bento.html",
  "static/css/scss/components/_project-bento.scss",
  "data/featured.toml",
]
usedOn = [
  ["Home", "/"],
]

[[rules]]
  rule = "Six tiles"
  why = "They fill two rows of three. Swap one to add one."
  alt = "Two full rows of three, not a seventh tile alone on a third row."
  do = "panel.on 17 17 26 20 2, panel.on 47 17 26 20 2, panel.on 77 17 26 20 2, panel.on 17 41 26 20 2, panel.on 47 41 26 20 2, panel.on 77 41 26 20 2"
  dont = "panel 17 6 26 20 2, panel 47 6 26 20 2, panel 77 6 26 20 2, panel 17 30 26 20 2, panel 47 30 26 20 2, panel 77 30 26 20 2, box.on 17 54 26 20 2"

[[rules]]
  rule = "Always 4:3"
  why = "Matching shapes keep the rows even."
  alt = "Tiles of one shape, not a mix of tall and wide."
  do = "pic.on 13 29 28 21, pic.on 46 29 28 21, pic.on 79 29 28 21"
  dont = "pic.on 12 18 20 44, pic.on 37 30 46 18, pic.on 88 29 20 20"

[[rules]]
  rule = "No device frames"
  why = "A frame shrinks the work you came to show."
  alt = "A plain screen, not one inside a laptop."
  do = "pic.on 28 17 64 46"
  dont = "box.on 34 16 52 38 3, box.white 37 19 46 32 1, dot.gray-400 72 27 3, path.gray-400 M42 46L54 31L63 41L68 36L78 46Z, path.on M24 57h72l-4 6H28z"
+++

```toml
# data/featured.toml
[[bento]]
page = "/work/token-map"
shape = "wide"
shot = "/images/bento/token-map-dark.webp"
```
