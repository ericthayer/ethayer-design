+++
title = "CoBank Design System · Case Study · Eric Thayer"
headline = "CoBank Design System"
tagline = "One shared design language for a farm credit bank."
summary = "The CoBank design system site, with foundations, components and workflows, plus State of Agrikit, a talk on taking the component library to a delivery platform with an MCP toolkit."
when = "November 2026"
role = "Design systems lead"
stack = ["Design system", "MCP", "Documentation"]
topics = ["banking"]
glyph = "CB"
color = "#F83800"
adventDay = 16
weight = 2
headerStyle = "small bg-dark hero-graphite"
image = "/images/advent/day-16.webp"
imageAlt = "CoBank Design System: the cobank.design home page"
phone = "/images/work/cobank-ds-phone.webp"
phoneAlt = "The CoBank Design System home page on a phone"
link = "https://cobank-component-library.netlify.app/"
linkLabel = "Visit Live Site"

lesson = "Make the right path the easy one. Rules nobody can find don't hold; an install command, a spec template and a review gate do."

processStyle = "log"
processTitle = "How it went"
processIntro = "Three years, from a new team of four to the system product teams build on."

[[links]]
  href = "https://state-of-agrikit.netlify.app/"
  label = "Visit State of Agrikit"

[[story]]
  heading = "Open for business"
  body = "One shared design language for CoBank teams."

[[story]]
  heading = "On the shelves"
  body = "Foundations, components and workflows in one place."

[[story]]
  heading = "Delivery"
  body = "State of Agrikit: 72 components, 325 releases and 10 MCP tools."

[[process]]
  kind = "iterated"
  heading = "A system built by a team, not by me"
  when = "December 2023"
  body = "I joined a new UX team of four to build the design system and a React component library. Every system before this one I had built alone. Our first month went to tokens, wireframes and the components behind our first prototype, and we planned the work alongside the product teams at PI planning."

[[process]]
  kind = "pivot"
  heading = "From contributor to steward"
  when = "2025"
  body = "I took ownership of the official design system and of Agrikit, our React and MUI component library in Storybook. The job shifted from building components to running the system: governance, documentation, Figma kits that match production, and support for more than 100 developers and 10 designers."

[[process]]
  kind = "iterated"
  heading = "Quality moved from memory to tooling"
  when = "2026"
  body = "Checklists depended on someone remembering them. Now pre-commit hooks catch drift between code, spec, story and docs, every pull request runs Playwright visual and axe checks, and visual diffs are approved before merge. Weekly accessibility and performance audit agents handle the rest."

[[process]]
  kind = "failed"
  heading = "The assistant knew MUI, not CoBank"
  when = "2026"
  body = "Asked for a customer card, a coding assistant wrote raw MUI with hard-coded colors, an image without alt text and an unlabeled icon button. Our own accessibility check found five issues. So I built the Agrikit MCP server: 10 tools that read the live library, plus rules, agents and 31 skills that one install command adds to a product repo."

[[process]]
  kind = "pivot"
  heading = "One handoff path instead of three"
  when = "October 2026"
  body = "Teams were reaching production three ways. Figma-first caused the most rework, because props were guessed and drift turned up in QA. Prototype-first was fast but had no agreed path to production. I proposed a component-first handoff with a spec that design and development approve before any code, and two teams piloted it for a sprint. It worked: developers built from a working prototype, which carried the UX and interaction details into the product."

[[process]]
  kind = "iterated"
  heading = "Dark mode, take two"
  when = "2026"
  body = "The first dark theme was a grayscale palette. The second, in progress by October, uses dark blues and tones drawn from the brand. It is one theme that switches between light, dark and system without a remount."

[[gallery]]
  src = "/images/advent/day-16-2.webp"
  alt = "CoBank Design System: the Agrikit toolkit card and the “Real people. Shared purpose.” section"

[[gallery]]
  src = "/images/advent/day-16-3.webp"
  alt = "CoBank Design System: the “Great work. Shared direction.” section with Design, Develop and Content tabs"
+++
