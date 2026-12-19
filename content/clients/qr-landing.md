+++
draft = true
title = "QR Landing Page · Client Work · Eric Thayer"
type = "work"
headline = "QR Landing Page"
tagline = "Scan a code, land on help."
summary = "A QR-driven landing page that routes Amazon sellers into onboarding and live support. Sellers scanning printed codes had been landing on pages built for desktop."
clientName = "Onsite Support"
when = "2023"
role = "Lead UI/UX designer + front-end developer"
workType = "Contract"
stack = ["HTML/CSS", "JavaScript", "Netlify"]
color = "#0B6E4F"
weight = 1
headerStyle = "small bg-dark gradient-blue-purple-270"
image = "/images/clients/qr-landing-hero.webp"
imageAlt = "QR Landing Page: the product page on phones"
phone = "/images/clients/qr-landing-phone.webp"
phoneAlt = "The QR landing page on a phone"
link = "https://qrlanding.netlify.app/"
linkLabel = "View the Demo"
processStyle = "notes"
processTitle = "Trade-offs"

[[links]]
  href = "https://github.com/ericthayer/qr-landing"
  label = "Source on GitHub"

[[links]]
  href = "/clients/figma-design-template/"
  label = "Related: The Figma Design Template"

[[story]]
  heading = "Where it started"
  body = "Sellers scanned a QR code on printed material and landed on pages built for a desktop browser."

[[story]]
  heading = "What I built"
  body = "A landing page tuned for the scan-to-support flow: one product, actions grouped together, and the hero video up front, with registration and support a tap away."

[[story]]
  heading = "What happened next"
  body = "It shipped on Netlify and became the template for later campaign pages."

[[process]]
  kind = "failed"
  heading = "YouTube cost the first paint"
  when = "2023"
  body = "The hero video came from YouTube, and Lighthouse showed the performance hit. Lazy loading the embed and turning off autoplay won some of it back. The next step I wrote down was a facade that loads the player only when someone asks for it."

[[process]]
  kind = "held"
  heading = "Phone first, and nearly phone only"
  when = "2023"
  body = "The page holds only a few items, so it was designed for the phone in a seller's hand rather than scaled down from a desktop layout."

[[gallery]]
  src = "/images/clients/qr-landing-lighthouse.webp"
  alt = "Lighthouse performance scores with video autoplay on"
  width = 998
  height = 352

+++
