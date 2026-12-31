+++
title = "Pattern Library · Eric Thayer"
headline = "Pattern Library"
subtitle = "The parts this site is made of, and when to use each one."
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
  rule = "Pick a token by its job."
  why = "Use a theme token such as --color-accent before a primitive such as --color-violet-600, and either before a raw value. npm test fails when a stylesheet gains a raw color."
[[rules]]
  rule = "Set the interface in DM Sans."
  why = "Knockout belongs to the Swiss-style poster art. Everywhere else it competes with it."
[[rules]]
  rule = "Give each region one primary button."
  why = "Two solid buttons side by side make the reader choose before they know the difference."
[[rules]]
  rule = "Never let color carry the meaning alone."
  why = "Pair it with a word, a shape or a position, so it survives grayscale and forced colors."
[[rules]]
  rule = "Start with HTML that works, then add the script."
  why = "Tabs begin as stacked sections and the quote strip as a list. If a script fails, the content is still there."
[[rules]]
  rule = "Move things, don’t fade them, as the page scrolls."
  why = "Readers stop anywhere, and half-faded text is hard to read. Reduced motion turns movement off."
+++
