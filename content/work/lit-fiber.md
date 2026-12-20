+++
walkthroughs = true
topics = ["telecommunications"]
title = "Integrity Infrastructure · Case Study · Eric Thayer"
headline = "Integrity Infrastructure"
tagline = "The motion-led concept, with a complete static fallback."
summary = "The motion-led concept for Integrity Infrastructure: a three.js hero of glass fiber strands with light pulses, GSAP scroll scenes, and service tiles that morph into detail sheets with view transitions. Every effect falls back to a complete static page."
when = "Fall 2026"
role = "Concept, design + build"
stack = ["three.js", "GSAP", "View Transitions"]
glyph = "LF"
color = "#F8B800"
adventDay = 21
weight = 7
headerStyle = "small bg-dark hero-graphite hero-pattern pattern-signal"
image = "/images/advent/day-21.webp"
imageAlt = "Integrity Infrastructure: the integrity-infrastructure.netlify.app home page"
client = true
phone = "/images/work/lit-fiber-phone.webp"
phoneAlt = "The Integrity Infrastructure home page on a phone"
link = "https://integrity-infrastructure.netlify.app/"
linkLabel = "Visit integrity-infrastructure.netlify.app"

processStyle = "log"
processTitle = "How it went"
processIntro = "A first pass built to get straight answers, then a round of client feedback."
[[links]]
  href = "https://github.com/ericthayer/integrity-infrastructure"
  label = "Source on GitHub"

[[story]]
  heading = "The brief"
  body = "A fiber construction company needed a site that says what it builds, long-haul fiber and the infrastructure that reaches the home but never goes inside it, and gets visitors to a quote, the safety packet, open roles or a subcontractor inquiry."

[[story]]
  heading = "The concept"
  body = "Lit Fiber: a three.js hero of glass fiber strands with light pulses, GSAP scroll scenes, and service tiles that morph into detail sheets with view transitions. Every effect falls back to a complete static page."

[[story]]
  heading = "The build"
  body = "A seven-page review site on the concept, a design system export, and a developer handoff written for a WordPress build, with no dependency on any one page builder."

[[process]]
  kind = "pivot"
  heading = "Several directions, one choice"
  when = "September to October 2026"
  body = "I showed the client more than one concept and brand board. They chose Lit Fiber, and I took the other concepts off the review site so feedback would stay on one direction."

[[process]]
  kind = "held"
  heading = "No guessing in the copy"
  when = "October 2026"
  body = "Anything we did not know yet reads \"Client to provide\". There were 71 of these marks across the first pass, counted by page in the review note, with a tiered list of what the client should send first."

[[process]]
  kind = "failed"
  heading = "A claim the facts did not support"
  when = "October 2026"
  body = "The About timeline named a headquarters that our own facts table still marked as pending. I caught it in review and removed it before the client saw it."

[[process]]
  kind = "iterated"
  heading = "The client's line replaced mine"
  when = "November 2026"
  body = "In the November feedback round, the client's tagline, \"Growing People. Connecting Possibilities.\", replaced my mission headline, \"Build by building people\", across the pages, the brand kit and the design system."

[[process]]
  kind = "iterated"
  heading = "Cards cut off on short laptop screens"
  when = "November 2026"
  body = "From 1024px wide, the Home values rail pins to the top, so on screens under about 800px tall the bottom of every card stayed below the fold. Card sizes now shrink with the viewport height, and the approved layouts at common screen sizes did not change."

[[process]]
  kind = "pivot"
  heading = "Safety figures moved into the packet"
  when = "November 2026"
  body = "Home and Safety were set to show safety rates with their reporting year. Until the figures are verified, they now live in the safety packet instead of on the pages. The first pass also added a safety record band and moved the packet down the page. I restored the original Safety layout the same day and kept only the move."

[[process]]
  kind = "failed"
  heading = "A reformatted image broke the build"
  when = "November 2026"
  body = "Splitting one image's srcset across several lines broke the Netlify build. Vite writes every srcset on one line, so my production parity test saw a changed page. The test now compares srcset entries instead of whitespace, and a new test proves that real changes still fail."

[[gallery]]
  src = "/images/work/lit-fiber-1.webp"
  slice = "/images/work/lit-fiber-1-mobile.webp"
  video = "/images/work/lit-fiber-1.webm"
  alt = "Switch between Oregon and Colorado on the service area map."

[[gallery]]
  src = "/images/work/lit-fiber-2.webp"
  slice = "/images/work/lit-fiber-2-mobile.webp"
  video = "/images/work/lit-fiber-2.webm"
  alt = "Open the service FAQs to see where the contractor’s work ends."
+++
