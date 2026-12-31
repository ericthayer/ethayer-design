+++
# A pattern at /patterns/{{ .Name }}/. Create one with:
#   npm run new patterns/name.md
# Put its example in layouts/partials/patterns/{{ .Name }}.html (a <main> with the
# class "main-content plib-stage"), calling the real component. For something a
# frame can't show, delete `outputs` and add [live] with a label and href.
# Delete the "draft" line to publish it. `npm test` lists what is missing.
draft = true
title = "{{ replace .Name "-" " " | title }} · Pattern Library · Eric Thayer"
headline = "{{ replace .Name "-" " " | title }}"
subtitle = ""     # one sentence: what it does for the reader
description = ""  # the same, for link previews
group = ""        # one of the groups in content/patterns/_index.md
weight = 100      # order inside its group
outputs = ["HTML", "example"]
use = []          # when this is the right choice
avoid = []        # when it isn't, and what to use instead
a11y = []         # keyboard, focus, names, contrast
sources = []      # files, from the repository root
usedOn = []       # [["Home", "/"], ["Work", "/work/"]]

[[rules]]
  rule = ""  # what to do
  why = ""   # what goes wrong otherwise
+++

How to add it: the shortest snippet that works.
