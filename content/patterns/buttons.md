+++
title = "Buttons · Pattern Library · Eric Thayer"
headline = "Buttons"
description = "Buttons: Show the next step, and how much it matters."
group = "Actions and navigation"
weight = 1
outputs = ["HTML", "example"]
art = "btn.on 12 29 44 22, btn.open.on 64 29 44 22"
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
  alt = "A solid button beside an outlined one, not two solid ones."
  do = "btn.on 12 30 44 20, btn.open.on 64 30 44 20"
  dont = "btn.on 12 30 44 20, btn.on 64 30 44 20"

[[rules]]
  rule = "Solid goes first"
  alt = "The solid button on the left, not on the right."
  do = "btn.on 12 30 44 20, btn.open 64 30 44 20, line 12 14 60"
  dont = "btn.open 12 30 44 20, btn.on 64 30 44 20, line 12 14 60"

[[rules]]
  rule = "Name the result"
  alt = "A button that says View Resume, not one that says Click Here."
  do = "box.on 14 26 92 28, text.mid.cut 60 44.5 12.5 View_Resume"
  dont = "box.on 14 26 92 28, text.mid.cut 60 44.5 12.5 Click_Here"

[[rules]]
  rule = "Underline links in text"
  alt = "An underlined word in a sentence, not a button in a sentence."
  do = "line 14 20 92, line 14 36 22, line.on 40 36 34, line.on 40 43 34 2, line 78 36 28, line 14 54 70"
  dont = "line 14 16 92, line 14 38 22, btn.on 40 30 34 20, line 78 38 28, line 14 60 70"
+++

```html
<div class="button-group">
  <a class="btn" href="/resume/">View Resume</a>
  <a class="btn btn--secondary" href="/contact/">Hire Me</a>
</div>

<a class="btn btn--tertiary" href="/work/cobank-ds/">CoBank Design System</a>
```
