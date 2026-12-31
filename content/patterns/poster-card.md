+++
title = "Poster Card · Pattern Library · Eric Thayer"
headline = "Poster Card"
subtitle = "Introduce a project with its artwork and link to its page."
description = "Poster Card: Introduce a project with its artwork and link to its page."
group = "Projects"
weight = 1
outputs = ["HTML", "example"]
use = [
  "The project grids on Home, Work and Tools.",
  "A set of projects the reader will browse, where each one has its own page.",
]
avoid = [
  "Showing what the interface looks like. Use a screen tile.",
  "A single project mentioned in passing. Use a link.",
  "Articles, people or anything that isn’t a project.",
]
a11y = [
  "The artwork is decorative and hidden from screen readers. The title is the link text.",
  "Keyboard focus outlines the whole card.",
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
  rule = "The whole card is one link."
  why = "Don’t put a second link or a button inside it."

[[rules]]
  rule = "Write the tagline as one short sentence."
  why = "It appears on hover and is always visible on touch screens, so it can’t hold anything essential."

[[rules]]
  rule = "This is where Knockout lives."
  why = "The title is part of the poster."

[[rules]]
  rule = "Colors come with the artwork."
  why = "They are in `data/posters.json`. Without artwork the card falls back to the project’s screenshot."
+++

```go-html-template
<div class="project-grid">
  {{ range (site.GetPage "/work").Pages.ByWeight }}
    {{ partial "2_components/project-card.html" . }}
  {{ end }}
</div>
```
