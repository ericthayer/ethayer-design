+++
title = "Poster Card · Pattern Library · Eric Thayer"
headline = "Poster Card"
subtitle = "Introduce a project with its artwork."
intro = "Use poster cards where people browse projects, each with its own page. To show what the interface looks like, use a [screen tile](/patterns/screen-tile/) instead."
description = "Poster Card: Introduce a project with its artwork and link to its page."
group = "Projects"
weight = 1
outputs = ["HTML", "example"]
art = "panel 8 16 30 48 3, box.gray-200 13 21 20 22 2, line 13 50 18, panel 82 16 30 48 3, box.gray-200 87 21 20 22 2, line 87 50 18, box.on 41 8 38 64 3, pie.white 46 14 28 3, line.white 46 52 28 4, line.white 46 61 18"
a11y = [
  "The title is the link",
  "Focus outlines the whole card",
]
sources = [
  "layouts/partials/2_components/project-card.html",
  "static/css/scss/components/_project-cards.scss",
  "data/posters.json",
]
usedOn = [
  ["Home", "/"],
  ["Work", "/work/"],
  ["Tools", "/tools/"],
]

[[rules]]
  rule = "Artwork, not screenshots"
  why = "Artwork gives each project its own face."
  alt = "A poster with a drawing, not one with a screenshot."
  do = "box.on 41 8 38 64 3, pie.white 46 14 28 3, line.white 46 52 28 4, line.white 46 61 18"
  dont = "box.on 41 8 38 64 3, box.white 46 16 28 22 2, dot.gray-400 67 22 2, path.gray-400 M49 35L56 24L62 32L65 28L71 35Z, line.white 46 52 28 4, line.white 46 61 18"

[[rules]]
  rule = "One link per card"
  why = "People can click anywhere without aiming."
  alt = "The whole card as one link, not a button inside it."
  do = "box.on 41 8 38 64 3, pie.white 46 14 28 3, line.white 46 52 28 4, line.white 46 61 18, cursor 64 40"
  dont = "box.on 41 8 38 64 3, pie.white 46 14 22 3, line.white 46 43 28 4, box.white 46 54 28 12 2, line.gray-700 53 58.5 14, cursor 65 58"

[[rules]]
  rule = "One short line"
  why = "It’s hidden until hover on a computer, so keep essentials out."
  alt = "One line under the title, not a paragraph."
  do = "box.on 41 8 38 64 3, pie.white 46 14 28 3, line.white 46 52 28 4, line.white 46 61 18"
  dont = "box.on 41 8 38 64 3, line.white 46 16 28 4, line.white 46 26.0 28, line.white 46 32.5 26, line.white 46 39.0 28, line.white 46 45.5 24, line.white 46 52.0 28, line.white 46 58.5 16"
+++

```go-html-template
<div class="project-grid">
  {{ range (site.GetPage "/work").Pages.ByWeight }}
    {{ partial "2_components/project-card.html" . }}
  {{ end }}
</div>
```
