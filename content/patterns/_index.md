+++
title = "Pattern Library · Eric Thayer"
headline = "Pattern Library"
description = "The interface patterns behind ethayer.design: what each one is for, its rules and its source."
headerStyle = "small bg-dark hero-graphite hero-pattern pattern-swatches"
# Reached from the Credits dialog only, for now: out of search and the sitemap.
# Remove noindex here and below to publish it more widely.
noindex = true

# The order of the groups on the page. Patterns sort by weight inside each.
groups = ["Foundations", "Page", "Actions and navigation", "Projects", "Quotes", "Forms and dialogs"]

[cascade]
  type = "patterns"
  noindex = true
  headerStyle = "small bg-dark hero-graphite hero-pattern pattern-modules"

[[rules]]
  rule = "Show, don’t tell"
  alt = "A picture, not six lines of text."
  do = "pic.on 22 12 76 56"
  dont = "line.on 14 12 92, line.on 14 22 86, line.on 14 32 92, line.on 14 42 80, line.on 14 52 90, line.on 14 62 56"

[[rules]]
  rule = "Tokens, not hex"
  alt = "A color called accent, not #639."
  do = "dot.violet-600 60 30 20, text.mid.on 60 68 14 accent"
  dont = "dot.violet-600 60 30 20, text.mid.on 60 68 14 #639"

[[rules]]
  rule = "One solid button"
  alt = "A solid button beside an outlined one, not two solid ones."
  do = "btn.on 12 30 44 20, btn.open.on 64 30 44 20"
  dont = "btn.on 12 30 44 20, btn.on 64 30 44 20"

[[rules]]
  rule = "Knockout stays on posters"
  alt = "Knockout on a poster, not on a button."
  do = "box.on 36 6 48 68, text.mid.cut.display 60 56 46 Aa"
  dont = "box.on 14 24 92 32, text.mid.cut.display 60 49 26 Send"

[[rules]]
  rule = "Never color alone"
  alt = "A tick and a cross in color, not two plain dots."
  do = "dot.teal-700 38 40 17, tick.white 30 31 17, dot.red-700 82 40 17, cross.white 75 33 14"
  dont = "dot.teal-700 38 40 17, dot.red-700 82 40 17"

[[rules]]
  rule = "Move, don’t fade"
  alt = "A block that slides, not one that fades in."
  do = "box.open 12 24 32 32, arrow.on 50 40 20, box.on 76 24 32 32"
  dont = "box.on.f3 8 24 32 32, box.on.f2 44 24 32 32, box.on 80 24 32 32"
+++
