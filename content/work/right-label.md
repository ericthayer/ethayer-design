+++
walkthroughs = true
topics = ["branding", "SaaS"]
title = "Right Label · Case Study · Eric Thayer"
headline = "Right Label"
tagline = "White labeling for any web app, without a rebuild."
summary = "Right Label puts each customer's logo and brand colors on a running web app, in any framework, while fonts, layout and behavior stay exactly as shipped. It's a set of framework-agnostic packages, a studio and a Chrome extension."
when = "December 2026"
role = "Design + build"
stack = ["Theming", "Web Components", "TypeScript"]
glyph = "RL"
color = "#E8590C"
tool = true
weight = 11
headerStyle = "small bg-dark hero-graphite hero-pattern pattern-swatches"
image = "/images/projects/right-label.webp"
imageAlt = "Right Label: the rightlabel.netlify.app home page"
phone = "/images/projects/right-label-phone.webp"
phoneAlt = "The Right Label home page on a phone"
link = "https://rightlabel.netlify.app/"
linkLabel = "Visit rightlabel.netlify.app"
[[links]]
  href = "https://github.com/ericthayer/right-label"
  label = "Source on GitHub"

[[story]]
  heading = "Brand the UI, not the product"
  body = "SaaS customers want their logo and colors in the app. Forking themes per customer doesn't scale, so Right Label changes only color and logos and leaves everything else alone."

[[story]]
  heading = "Detect, map, compile, apply"
  body = "It reads the live page to find which variables and hard-coded colors carry the brand, records that as a token map, compiles the customer's theme into an override sheet with text contrast checked against WCAG AA, and applies it. remove() puts the page back exactly as it was."

[[story]]
  heading = "Where it stands"
  body = "Core, detect, runtime, studio, server and CLI packages plus a Chrome extension, with server first paint, pinned token maps checked in CI and a strict CSP guide. The MVP is feature-complete and not yet validated against production apps."

[[gallery]]
  src = "/images/work/right-label-1.webp"
  slice = "/images/work/right-label-1-mobile.webp"
  video = "/images/work/right-label-1.webm"
  alt = "Switch customers to see the same CRM take on three brand identities."

[[gallery]]
  src = "/images/work/right-label-2.webp"
  slice = "/images/work/right-label-2-mobile.webp"
  video = "/images/work/right-label-2.webm"
  alt = "Open the custom theme editor beside the live CRM preview."
+++
