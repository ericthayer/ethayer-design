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
  do = "pic.on 28 16 64 48"
  dont = "panel 14 8 92 64, line.on 24 18 72, line.on 24 26 66, line.on 24 34 72, line.on 24 42 60, line.on 24 50 70, line.on 24 58 40"

[[rules]]
  rule = "Tokens, not hex"
  alt = "A color called accent, not #639."
  do = "dot.violet-600 60 30 15, text.mid.on 60 63 12 accent"
  dont = "dot.violet-600 60 30 15, text.mid.on 60 63 12 #639"

[[rules]]
  rule = "One solid button"
  alt = "A solid button beside an outlined one, not two solid ones."
  do = "btn.on 18 31 38 17, btn.open.on 64 31 38 17"
  dont = "btn.on 18 31 38 17, btn.on 64 31 38 17"

[[rules]]
  rule = "Knockout stays on posters"
  alt = "Knockout on a poster, not on a button."
  do = "box.on 41 8 38 64 3, text.mid.white.display 60 53 38 Aa"
  dont = "box.on 20 28 80 24 3, text.mid.white.display 60 47 19 Send"

[[rules]]
  rule = "Never color alone"
  alt = "A tick and a cross in color, not two plain dots."
  do = "dot.violet-600 42 40 13, tick.white 36 34 11, dot.gray-700 78 40 13, cross.white 73 35 10"
  dont = "dot.violet-600 42 40 13, dot.gray-700 78 40 13"

[[rules]]
  rule = "Move, don’t fade"
  alt = "A block that slides, not one that fades in."
  do = "panel 16 27 26 26, arrow.on 50 40 18, box.on 78 27 26 26"
  dont = "box.f3.on 16 27 26 26, box.f2.on 47 27 26 26, box.on 78 27 26 26"
+++
