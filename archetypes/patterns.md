+++
# A pattern at /patterns/<level>/{{ .Name }}/. The levels are foundations, atoms,
# molecules and organisms. Create one with:
#   npm run new patterns/molecules/name.md
# Put its example in layouts/partials/patterns/{{ .Name }}.html (a <main> with the
# class "main-content plib-stage"), calling the real component. For something a
# frame can't show, delete `outputs` and add [live] with a label and href.
# Delete the "draft" line to publish it. `npm test` lists what is missing.
draft = true
title = "{{ replace .Name "-" " " | title }} · Pattern Library · Eric Thayer"
headline = "{{ replace .Name "-" " " | title }}"
subtitle = ""     # one line in the banner: what it does
intro = ""        # two sentences: when to use it, and what to use instead
description = ""  # one sentence, for link previews only
weight = 100      # order inside its level
# Its picture on the wall. Shapes: layouts/partials/1_elements/pattern-art.html
art = "box.on 20 14 80 52"
outputs = ["HTML", "example"]
a11y = []         # a few words each: keyboard, focus, names, contrast
sources = []      # files, from the repository root
usedOn = []       # [["Home", "/"], ["Work", "/work/"]]

# Three or four rules, each drawn: do beside don't.
[[rules]]
  rule = ""  # caption, four words at most
  why = ""   # the reason, 15 words at most
  alt = ""   # what the two pictures show, for screen readers
  do = ""
  dont = ""
+++

```html
The shortest snippet that works. No prose.
```
