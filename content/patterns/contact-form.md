+++
title = "Contact Form · Pattern Library · Eric Thayer"
headline = "Contact Form"
subtitle = "Ask for as little as it takes to reply."
description = "Contact Form: Ask for as little as it takes to reply."
group = "Forms and dialogs"
weight = 1
use = [
  "Contact, once.",
  "A starting point for any new form: labels above, errors below, one button.",
]
avoid = [
  "Newsletter or login forms. They need their own rules.",
  "Asking for budget, timeline or company up front. Ask in the reply.",
]
a11y = [
  "Every field has a visible `label`. Placeholders don’t count.",
  "Sending with errors moves focus to the first one and reads out its message.",
  "`autocomplete` is set on name, email and phone.",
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
  rule = "Require only what you need to answer."
  why = "That is a name and an email address. Mark the rest “(optional)”."

[[rules]]
  rule = "Put the rules in the HTML."
  why = "`required`, `type` and `pattern` work without a script."

[[rules]]
  rule = "Say how to fix it."
  why = "“Enter an email address, like name@example.com”, not “Invalid email”."

[[rules]]
  rule = "Wait until they leave the field."
  why = "Errors never appear while someone is still typing. They do clear while typing."
+++

```html
<label for="Email">Email address</label>
<input id="Email" name="Email" type="email" autocomplete="email" required>
<span id="Email-error" class="postcard__error">Enter an email address, like name@example.com.</span>
```

The message’s id is the field’s id plus `-error`. That is how `js/form-errors` finds it.
