+++
title = "Playwell · Case Study · Eric Thayer"
headline = "Playwell"
tagline = "Product tours that feel native to your app."
summary = "Playwell is a framework-agnostic onboarding runtime, installed with one async script tag or an npm SDK, plus Playwell Studio, where nontechnical teammates build, preview, publish and roll back guided tours on the live site."
when = "October 2026"
role = "Product design + build"
stack = ["Onboarding", "Shadow DOM", "React"]
glyph = "PW"
color = "#0D9488"
weight = 13
headerStyle = "small bg-dark gradient-blue-purple-270"
image = "/images/projects/playwell.webp"
imageAlt = "Playwell: the playwell-onboarding-gpxr.bolt.host home page"
phone = "/images/projects/playwell-phone.webp"
phoneAlt = "The Playwell home page on a phone"
link = "https://playwell-onboarding-gpxr.bolt.host/"
linkLabel = "Try the Live Demo"
[[links]]
  href = "https://github.com/ericthayer/playwell"
  label = "Source on GitHub"

[[story]]
  heading = "Tours that look bolted on"
  body = "Most onboarding tools render in their own style on top of your product. Playwell renders tooltips, spotlights and modals inside a Shadow DOM using the page's own fonts and a small set of theme tokens."

[[story]]
  heading = "No code after install"
  body = "A developer pastes one snippet. From then on, Studio lets a product owner pick elements on the live page, write and reorder steps, preview a draft without touching the published tour, publish immutable versions and roll back."

[[story]]
  heading = "Private by default"
  body = "Telemetry is opt-in and never captures page content or form input. The live demo runs a sample tour on a CRM page and opens Studio in the browser; the repo adds the API, Postgres storage and Playwright and axe suites."

[[gallery]]
  src = "/images/projects/playwell-2.webp"
  alt = "Playwell: the sample tour spotlighting the deal pipeline on a demo CRM"

[[gallery]]
  src = "/images/projects/playwell-3.webp"
  alt = "Playwell Studio: five steps, a live preview of the CRM and tour theme controls"
+++
