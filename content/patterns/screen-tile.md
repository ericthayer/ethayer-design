+++
title = "Screen Tile · Pattern Library · Eric Thayer"
headline = "Screen Tile"
description = "Screen Tile: Show a real screen from a project, with its name below."
group = "Projects"
weight = 2
outputs = ["HTML", "example"]
art = "pic 8 8 32 24, line 8 35 18 3, pic.on 44 8 32 24, line.on 44 35 24 3, pic 80 8 32 24, line 80 35 20 3, pic 8 44 32 24, line 8 71 22 3, pic 44 44 32 24, line 44 71 16 3, pic 80 44 32 24, line 80 71 24 3"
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
  alt = "Two full rows of three, not a seventh tile alone on a third row."
  do = "box.on 16 16 27 21, box.on 47 16 27 21, box.on 78 16 27 21, box.on 16 41 27 21, box.on 47 41 27 21, box.on 78 41 27 21"
  dont = "box.on 16 6 27 20, box.on 47 6 27 20, box.on 78 6 27 20, box.on 16 30 27 20, box.on 47 30 27 20, box.on 78 30 27 20, box.on 16 54 27 20"

[[rules]]
  rule = "Always 4:3"
  alt = "Tiles of one shape, not a mix of tall and wide."
  do = "pic.on 8 24 32 24, pic.on 44 24 32 24, pic.on 80 24 32 24"
  dont = "pic.on 8 12 22 52, pic.on 36 24 50 18, pic.on 92 24 20 20"

[[rules]]
  rule = "No device frames"
  alt = "A plain screen, not one inside a laptop."
  do = "pic.on 24 13 72 54"
  dont = "box.on 32 14 56 40 3, pic.white 36 18 48 32, path.on M20 58h80l-6 6H26z"
+++

```toml
# data/featured.toml
[[bento]]
page = "/work/token-map"
shape = "wide"
shot = "/images/bento/token-map-dark.webp"
```
