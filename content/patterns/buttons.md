+++
title = "Buttons · Pattern Library · Eric Thayer"
headline = "Buttons"
subtitle = "Show the next step, and how much it matters."
intro = "Use a button for a step you want people to take: solid for the main one, outlined for the alternative, and an arrow link for “read more”. Inside a sentence, use an underlined link instead."
description = "Buttons: Show the next step, and how much it matters."
group = "Actions and navigation"
weight = 1
outputs = ["HTML", "example"]
art = "panel 14 8 92 64, line.gray-700 24 20 40 4, line 24 30 64, line 24 37 50, btn.on 24 50 30 13, btn.open.on 60 50 30 13"
a11y = [
  "44px tall, 48px for large",
  "Same label twice? Add the subject with `aria-label`",
  "`a` goes, `button` does",
]
sources = [
  "static/css/scss/elements/_buttons.scss",
  "static/css/scss/elements/_button-group.scss",
]
usedOn = [
  ["Home", "/"],
  ["About", "/about/"],
  ["Thank You", "/thank-you/"],
]

[[rules]]
  rule = "One solid button"
  why = "The solid one says “start here”. A second one cancels it out."
  alt = "A solid button beside an outlined one, not two solid ones."
  do = "btn.on 18 31 38 17, btn.open.on 64 31 38 17"
  dont = "btn.on 18 31 38 17, btn.on 64 31 38 17"

[[rules]]
  rule = "Solid goes first"
  why = "People read, and tab, from left to right."
  alt = "The solid button on the left, not on the right."
  do = "line 18 20 50, btn.on 18 34 38 17, btn.open 64 34 38 17"
  dont = "line 18 20 50, btn.open 18 34 38 17, btn.on 64 34 38 17"

[[rules]]
  rule = "Name the result"
  why = "People should know what happens before they press."
  alt = "A button that says View Resume, not one that says Click Here."
  do = "box.on 20 28 80 24 3, text.mid.white 60 43.8 11.5 View_Resume"
  dont = "box.on 20 28 80 24 3, text.mid.white 60 43.8 11.5 Click_Here"

[[rules]]
  rule = "Underline links in text"
  why = "A button breaks up the line and looks more urgent than it is."
  alt = "An underlined word in a sentence, not a button in a sentence."
  do = "panel 14 8 92 64, line 24 22 72, line 24 37 18, line.on 46 37 26, line.on 46 41.5 26 1.2, line 76 37 20, line 24 52 50"
  dont = "panel 14 8 92 64, line 24 18 72, line 24 38 18, btn.on 46 31 26 16, line 76 38 20, line 24 56 50"
+++

```html
<div class="button-group">
  <a class="btn" href="/resume/">View Resume</a>
  <a class="btn btn--secondary" href="/contact/">Hire Me</a>
</div>

<a class="btn btn--tertiary" href="/work/cobank-ds/">CoBank Design System</a>
```
