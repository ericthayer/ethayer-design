+++
title = "Playwell · Case Study · Eric Thayer"
headline = "Playwell"
tagline = "Product tours that feel native to your app."
summary = "Playwell is a framework-agnostic onboarding runtime, installed with one async script tag or an npm SDK, plus Playwell Studio, where nontechnical teammates build, preview, publish and roll back guided tours on the live site."
when = "October 2026"
role = "Product design + build"
stack = ["Onboarding", "Shadow DOM", "React"]
glyph = "PW"
color = "#4F46E5"
weight = 13
headerStyle = "small bg-dark gradient-blue-purple-270"
image = "/images/projects/playwell.webp"
imageAlt = "Playwell Studio: picking a target on the live page while editing a three-step tour"
link = "https://github.com/ericthayer/playwell"
linkLabel = "View on GitHub"

[[story]]
  heading = "Tours that look bolted on"
  body = "Most onboarding tools render in their own style on top of your product. Playwell renders tooltips, spotlights and modals inside a Shadow DOM using the page's own fonts and a small set of theme tokens."

[[story]]
  heading = "No code after install"
  body = "A developer pastes one snippet. From then on, Studio lets a product owner pick elements on the live page, write and reorder steps, preview a draft without touching the published tour, publish immutable versions and roll back."

[[story]]
  heading = "Private by default"
  body = "Telemetry is opt-in and never captures page content or form input. The repo covers the contracts and a first local vertical slice, with Playwright and axe suites; cloud and CDN deployment are next on the roadmap."

[[gallery]]
  src = "/images/projects/playwell-2.webp"
  alt = "Playwell Studio: previewing a draft step on the host page"

[[gallery]]
  src = "/images/projects/playwell-3.webp"
  alt = "Playwell Studio: analytics for the welcome tour, with starts, completions and step views"
+++
