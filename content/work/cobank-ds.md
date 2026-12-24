+++
title = "CoBank Design System · Case Study · Eric Thayer"
headline = "CoBank Design System"
tagline = "One shared design language for a farm credit bank."
summary = "The design system and React component library behind CoBank’s Customer Portal, DAX and 8 internal micro-frontends. I helped build it from scratch on a UX team of four, then took over leading it, including the agent tooling that keeps it consistent."
when = "2023 to today"
role = "Design systems lead"
stack = ["Design system", "React + MUI", "MCP"]
topics = ["banking"]
glyph = "CB"
color = "#F83800"
weight = 2
headerStyle = "small bg-dark hero-graphite"
image = "/images/advent/day-16.webp"
imageAlt = "CoBank Design System: the cobank.design home page"
phone = "/images/work/cobank-ds-phone.webp"
phoneAlt = "The CoBank Design System home page on a phone"
link = "https://cobank-component-library.netlify.app/"
linkLabel = "Visit Live Site"

quoteBy = "Matt Timmons"

processStyle = "decisions"
processTitle = "Decisions that shaped it"
processIntro = "What I chose at each stage, and why."

[[links]]
  href = "https://state-of-agrikit.netlify.app/"
  label = "Visit State of Agrikit"

[[story]]
  heading = "A new team, no system"
  body = "CoBank hired me in December 2023 onto a newly formed UX team of four, to build a design system and React component library from scratch. The first month went into tokens, wireframes and components, which fed our first design and prototype."

[[story]]
  heading = "Many products, one steward"
  body = "The library had to work across very different products, and it serves more than 120 designers and developers. As the only front-end steward for the whole system, I needed updates to be predictable and safe."

[[story]]
  heading = "Where it stands"
  body = "Agrikit, our React and Material UI library, has 72 components, 325 releases and 10 MCP tools. It is documented in Storybook, with Figma kits aligned to the production components."

[[results]]
  value = "40%"
  label = "less feature development time with an agentic engineering loop"

[[results]]
  value = "33%"
  label = "fewer release fixes caused by design drift"

[[results]]
  value = "37%"
  label = "fewer runtime performance and accessibility errors"

[[process]]
  kind = "held"
  heading = "Compile the brand into tokens first"
  when = "2023 to 2024"
  body = "I built the CoBank theme so the visual language compiles into design tokens at build time and comes out as CSS custom properties. The goal was one source of truth: the same system in the Figma libraries and in production code."

[[process]]
  kind = "held"
  heading = "Own adoption, not just components"
  when = "2025"
  body = "Adoption depends on the work around the components, so I owned that too: Storybook docs, usage guidance, Figma kits, templates, examples and support."

[[process]]
  kind = "held"
  heading = "Give coding agents rules"
  when = "2025"
  body = "I defined the rules, instructions and skills agents follow when they change the system, then built an Agrikit MCP server, custom agents and self-healing workflows. Specs drive the work, so behavior stays consistent across apps."

[[process]]
  kind = "held"
  heading = "Catch drift before release"
  body = "An automated spec and drift detection tool runs in the CI/CD pipelines, so differences between the spec and the code surface before a release instead of after it."

[[process]]
  kind = "held"
  heading = "Prototype with the real components"
  when = "2025"
  body = "I produced more than 50 coded prototypes to test ideas early, and set up a component-first workflow so teammates who don’t code can prototype in a React app with production-ready output."

[[next]]
  label = "Read the Full CoBank Story"
  href = "timeline/cobank/"
[[next]]
  label = "View My Resume"
  href = "resume/"
  secondary = true
[[next]]
  label = "Contact Me"
  href = "contact/"
  secondary = true

[[gallery]]
  src = "/images/advent/day-16-2.webp"
  alt = "CoBank Design System: the Agrikit toolkit card and the “Real people. Shared purpose.” section"

[[gallery]]
  src = "/images/advent/day-16-3.webp"
  alt = "CoBank Design System: the “Great work. Shared direction.” section with Design, Develop and Content tabs"
+++
