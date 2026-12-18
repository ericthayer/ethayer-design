+++
title = "QR Landing Page · Client Work · Eric Thayer"
type = "work"
headline = "QR Landing Page"
tagline = "A mobile-only product page for Onsite Support customers."
summary = "A front-end landing page prototype for Onsite Support customers. It is mobile-only by design: the content is cut to a few items with grouped actions, so the hero video and the product stay in view."
when = "2023"
role = "Front-end prototype"
stack = ["Mobile-only", "Performance"]
glyph = "QL"
color = "#0B6E4F"
weight = 1
workType = "Product work"
headerStyle = "small bg-dark gradient-blue-purple-270"
image = "/images/clients/qr-landing-hero.webp"
imageAlt = "QR Landing Page: the product page on phones"
phone = "/images/clients/qr-landing-phone.webp"
phoneAlt = "The QR landing page on a phone"
link = "https://qrlanding.netlify.app/"
linkLabel = "View the demo"

processStyle = "notes"
processTitle = "Trade-offs"
[[links]]
  href = "https://github.com/ericthayer/qr-landing"
  label = "Source on GitHub"

[[process]]
  kind = "failed"
  heading = "YouTube cost the first paint"
  when = "2023"
  body = "The hero video came from YouTube, and Lighthouse showed the performance hit. Lazy loading the embed and turning off autoplay won some of it back. The next step I wrote down was a facade that loads the player only when someone asks for it."

[[process]]
  kind = "held"
  heading = "No desktop layout, on purpose"
  when = "2023"
  body = "Because the page holds only a few items, it needs no separate layout for large screens. That kept the build small."

[[gallery]]
  src = "/images/clients/qr-landing-lighthouse.webp"
  alt = "QR Landing Page: Lighthouse performance scores with video autoplay on"
  width = 998
  height = 352

+++
