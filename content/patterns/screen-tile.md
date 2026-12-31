+++
title = "Screen Tile · Pattern Library · Eric Thayer"
headline = "Screen Tile"
subtitle = "Show a real screen from a project, with its name below."
description = "Screen Tile: Show a real screen from a project, with its name below."
group = "Projects"
weight = 2
outputs = ["HTML", "example"]
use = [
  "More to Explore on Home: six projects the posters above don’t cover.",
  "Work that a screenshot explains faster than a title.",
]
avoid = [
  "The main project grid. Use poster cards.",
  "A picture that needs a caption or a close look. Use a screenshot plate.",
]
a11y = [
  "The picture is decorative here. The project’s name is the link.",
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
  rule = "Six tiles, no more."
  why = "They fill two rows of three. Swap one out to add one."

[[rules]]
  rule = "Crop to 4:3, about 1200 × 900."
  why = "The tile shows the top of a taller picture, or its foot with `rest = \"bottom\"`."

[[rules]]
  rule = "Use a real screen."
  why = "No device frames and no mockups."
+++

```toml
# data/featured.toml
[[bento]]
page = "/work/token-map"
shape = "wide"
shot = "/images/bento/token-map-dark.webp"
```
