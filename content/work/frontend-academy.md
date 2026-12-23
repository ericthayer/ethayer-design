+++
title = "Frontend Academy · Case Study · Eric Thayer"
headline = "Frontend Academy"
tagline = "Frontend fluency for product designers."
summary = "A course that teaches product designers the code side of their work: eight modules and 32 short lessons, each idea mapped to something they already do in Figma."
when = "November 2026"
role = "Design + build"
stack = ["Education", "Frontend", "Design"]
glyph = "FA"
color = "#0058F8"
adventDay = 19
weight = 8
headerStyle = "small bg-dark hero-graphite"
image = "/images/advent/day-19.webp"
imageAlt = "Frontend Academy: the masterd3v.netlify.app home page"
phone = "/images/work/frontend-academy-phone.webp"
phoneAlt = "The Frontend Academy home page on a phone"
link = "https://masterd3v.netlify.app/"
linkLabel = "Visit Live Site"

processStyle = "cards"
processTitle = "How it was built"
processIntro = "Built in three days in October 2026 for CoBank designers and developers. A few designers took the course."

[[links]]
  href = "https://github.com/ericthayer/master-frontend"
  label = "Source on GitHub"

[[story]]
  heading = "First sip"
  body = "Frontend fluency for product designers."

[[story]]
  heading = "The fizz"
  body = "Eight modules and 32 short lessons, about five hours in all."

[[story]]
  heading = "Refill"
  body = "Every idea is mapped to something you already do in Figma."

[[process]]
  kind = "held"
  heading = "No build step"
  body = "It started as a Claude artifact, which serves files as written, so there was nothing to build. I kept it that way on Netlify: plain Web Components and native ES modules, no bundler and no build settings to maintain. Types are still checked in strict mode through JSDoc."

[[process]]
  kind = "iterated"
  heading = "Foundations before tooling"
  body = "The modules run HTML and CSS, Markdown, Git, DevTools, accessibility, components, then Vite and CI/CD. Designers learn what they are shipping before the tools that ship it."

[[process]]
  kind = "iterated"
  heading = "Start from Figma"
  body = "Where it can, a lesson starts from something designers already do. A component is a main component, a prop is a variant property, and design tokens are Figma variables exported to CSS. A state in Figma with no prop in code is a gap to raise."

[[process]]
  kind = "pivot"
  heading = "From a shared draft to a public site"
  body = "The first version ran as a shared Claude artifact, with progress synced per person and a team view where I could see everyone's progress. To make it public I moved it to Netlify, where progress stays in each browser. The first deploy returned a 404 because Netlify published the repo root instead of the portal folder."

[[gallery]]
  src = "/images/advent/day-19-2.webp"
  alt = "Frontend Academy: the Search lessons panel open on masterd3v.netlify.app"

[[gallery]]
  src = "/images/advent/day-19-3.webp"
  alt = "Frontend Academy: the HTML is structure lesson"
+++
