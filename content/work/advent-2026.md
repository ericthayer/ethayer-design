+++
title = "Advent 2026 · Case Study · Eric Thayer"
headline = "Advent 2026"
tagline = "One year of work, three advent calendars, 24 doors each."
summary = "Three calendars read one shared file of 24 projects: The Tower, an Escher-style tower drawn in code; Boardwalk ’26, an 8-bit side-scroller; and a calm bento wall of doors. Every door holds a project, and the Tower and Boardwalk ask a Laws of UX question to open early."
when = "December 2026"
role = "Concept, design + build"
stack = ["TypeScript", "Web Components", "GSAP", "PWA"]
glyph = "26"
color = "#6844FC"
weight = 9
headerStyle = "small bg-dark gradient-blue-purple-270"
image = "/images/advent/advent-boardwalk.webp"
imageAlt = "Boardwalk ’26: a pixel-art boardwalk at sunset with a skater at the start line"
phone = "/images/work/advent-2026-phone.webp"
phoneAlt = "The Tower calendar on a phone"
link = "https://advent-design-boardwalk.netlify.app/"
linkLabel = "Play Boardwalk ’26"

lesson = "One shared data file kept three very different calendars honest. Every fix to a project's details landed everywhere at once."

[[links]]
  href = "https://advent-design.netlify.app/"
  label = "Visit The Tower"

[[links]]
  href = "https://advent-design-atlas.netlify.app/"
  label = "Visit the bento calendar"

[[links]]
  href = "https://github.com/ericthayer/advent-calendar"
  label = "Source on GitHub"

[[story]]
  heading = "One source"
  body = "All three calendars read one shared file of 24 projects. I change a line once and every calendar picks it up on its next build."

[[story]]
  heading = "Three worlds"
  body = "The Tower draws every story, cloud and passerby in SVG generated in code. Boardwalk ’26 is a side-scroller with chiptune sound synthesized live by the Web Audio API. The bento wall has no build step and opens doors with view transitions."

[[story]]
  heading = "Built to keep"
  body = "TypeScript and Web Components with no framework, installable as offline web apps on Netlify. This portfolio’s Recent Work section reads the same project file."

[[process]]
  kind = "iterated"
  heading = "24 doors from a longer list"
  when = "November 2026"
  body = "I kept a candidates inventory and cut it down to 24. Day 13 was swapped for the white-label brand kit, and Univia moved to day 1."

[[process]]
  kind = "iterated"
  heading = "A quiz you can turn off"
  when = "November 2026"
  body = "Each door asks a Laws of UX question. I added an on and off switch to the quiz on all three calendars, then put it inside every detail view."

[[process]]
  kind = "failed"
  heading = "Safari broke the Tower"
  when = "November 2026"
  body = "The Tower's floor sheared in Safari and its color modes failed on iOS Safari. Both needed fixes specific to Safari."

[[process]]
  kind = "pivot"
  heading = "Drawn intro out, supplied artwork in"
  when = "December 2026"
  body = "I drew an aerial view of the whole Boardwalk for the intro, then replaced it the next day with a dusk shoreline illustration."

[[process]]
  kind = "iterated"
  heading = "Consistency across three calendars"
  when = "December 2026"
  body = "Atlas did not open past days on load the way Tower and Boardwalk did, and Boardwalk cropped 16:9 screenshots on phones. Sound effects ship off by default."

[[gallery]]
  src = "/images/advent/advent-tower.webp"
  alt = "The Tower: a black and white Escher-style tower over a checkered floor"

[[gallery]]
  src = "/images/advent/advent-atlas.webp"
  alt = "The bento calendar: a wall of colored project tiles, one door per day"
+++
