+++
title = "Poster Card · Pattern Library · Eric Thayer"
headline = "Poster Card"
description = "Poster Card: Introduce a project with its artwork and link to its page."
group = "Projects"
weight = 1
outputs = ["HTML", "example"]
art = "box.on 36 6 48 68, pie.cut 40 10 40 3, dot.cut 52 20 8, line.cut 40 56 40 6, line.cut 40 65 26 5"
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
  alt = "A poster with a drawing, not one with a screenshot."
  do = "box.on 38 6 44 68, pie.cut 42 10 36 3, dot.cut 53 20 8, line.cut 42 54 36 6, line.cut 42 64 22 5"
  dont = "box.on 38 6 44 68, pic.white 42 12 36 26, line.cut 42 54 36 6, line.cut 42 64 22 5"

[[rules]]
  rule = "One link per card"
  alt = "The whole card as one link, not a button inside it."
  do = "box.on 38 6 44 68, pie.cut 42 10 36 3, line.cut 42 54 36 6, cursor 66 42"
  dont = "box.on 38 6 44 68, pie.cut 42 10 26 3, line.cut 42 42 36 6, btn.cut 42 54 36 14, cursor 66 58"

[[rules]]
  rule = "One short line"
  alt = "One line under the title, not a paragraph."
  do = "box.on 38 6 44 68, pie.cut 42 10 36 3, line.cut 42 54 36 6, line.cut 42 65 28 3"
  dont = "box.on 38 6 44 68, line.cut 42 14 36 6, line.cut 42 26 36 3, line.cut 42 33 34 3, line.cut 42 40 36 3, line.cut 42 47 30 3, line.cut 42 54 36 3, line.cut 42 61 20 3"
+++

```go-html-template
<div class="project-grid">
  {{ range (site.GetPage "/work").Pages.ByWeight }}
    {{ partial "2_components/project-card.html" . }}
  {{ end }}
</div>
```
