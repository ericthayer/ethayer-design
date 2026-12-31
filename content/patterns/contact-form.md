+++
title = "Contact Form · Pattern Library · Eric Thayer"
headline = "Contact Form"
description = "Contact Form: Ask for as little as it takes to reply."
group = "Forms and dialogs"
weight = 1
art = "line.on 20 8 24, box.open.on 20 16 80 14, line.on 20 37 32, box.open.on 20 45 80 14, btn.on 20 65 34 12"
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
  alt = "Two fields, not six."
  do = "box.open.on 24 14 72 14, box.open.on 24 34 72 14, btn.on 24 56 32 12"
  dont = "box.open.on 24 4 72 8, box.open.on 24 15 72 8, box.open.on 24 26 72 8, box.open.on 24 37 72 8, box.open.on 24 48 72 8, box.open.on 24 59 72 8, btn.on 24 69 24 9"

[[rules]]
  rule = "Labels stay put"
  alt = "A label above the field, not inside it."
  do = "text.on 18 30 12 Email, box.open.on 18 36 84 22"
  dont = "box.open.on 18 30 84 22, text.f1.on 26 45 12 Email"

[[rules]]
  rule = "Say the fix"
  alt = "An error that gives an example, not one that says Invalid."
  do = "box.open.red-700 14 16 92 22, line 22 25 30, text.red-700 14 54 10 Try_jo@example.com"
  dont = "box.open.red-700 14 16 92 22, line 22 25 30, text.red-700 14 54 10 Invalid"
+++

```html
<label for="Email">Email address</label>
<input id="Email" name="Email" type="email" autocomplete="email" required>
<span id="Email-error" class="postcard__error">Enter an email address, like name@example.com.</span>
```
