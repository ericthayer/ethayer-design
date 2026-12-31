+++
title = "Contact Form · Pattern Library · Eric Thayer"
headline = "Contact Form"
subtitle = "Ask for as little as it takes to reply."
intro = "Use it on Contact, and as the starting point for any new form. Ask about budget or timeline in your reply, not here."
description = "Contact Form: Ask for as little as it takes to reply."
group = "Forms and dialogs"
weight = 1
art = "panel 26 6 68 68, line.gray-700 34 13 18, panel 34 18 52 11 2, line.gray-700 34 35 24, panel 34 40 52 11 2, btn.on 34 58 22 10"
a11y = [
  "A visible `label` on every field",
  "Errors take focus",
  "`autocomplete` on name, email and phone",
]
sources = [
  "layouts/partials/3_modules/contact-inquiry.html",
  "static/js/form-errors/errors.js",
  "static/css/scss/components/_postcard.scss",
]
usedOn = [
  ["Contact", "/contact/"],
]

[live]
  label = "See It on Contact"
  href = "/contact/#contact"

[[rules]]
  rule = "Ask for less"
  why = "You only need a name and an email. Mark the rest optional."
  alt = "Two fields, not six."
  do = "panel 26 6 68 68, line 34 15 18, panel.on 34 20 52 11 2, line 34 37 24, panel.on 34 42 52 11 2, btn.on 34 59 20 9"
  dont = "panel 26 6 68 68, panel.on 34 11 52 6 1, panel.on 34 19 52 6 1, panel.on 34 27 52 6 1, panel.on 34 35 52 6 1, panel.on 34 43 52 6 1, panel.on 34 51 52 6 1, btn.on 34 61 20 8"

[[rules]]
  rule = "Labels stay put"
  why = "A label inside the field vanishes as soon as you type."
  alt = "A label above the field, not inside it."
  do = "text.on 22 32 10 Email, panel 22 37 76 17 2"
  dont = "panel 22 31 76 17 2, text.on 28 43 10 Email"

[[rules]]
  rule = "Say the fix"
  why = "“Invalid” says something is wrong, not what to do."
  alt = "An error that gives an example, not one that says Invalid."
  do = "panel.on 18 22 84 17 2, line 25 29.5 24, text.on 18 51 9 Try_jo@example.com"
  dont = "panel.on 18 22 84 17 2, line 25 29.5 24, text.on 18 51 9 Invalid"
+++

```html
<label for="Email">Email address</label>
<input id="Email" name="Email" type="email" autocomplete="email" required>
<span id="Email-error" class="postcard__error">Enter an email address, like name@example.com.</span>
```
