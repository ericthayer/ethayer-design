+++
title = "Agentic Orchestrator · Case Study · Eric Thayer"
headline = "Agentic Orchestrator"
tagline = "A spec-driven starter for AI coding agents."
summary = "A Vite and React 19 starter where nine rule files and a spec for every component tell your coding agent how to build, before it writes a line."
when = "November 2026"
role = "Design + build"
stack = ["AI tooling", "React 19", "Specs"]
glyph = "AO"
color = "#F8B800"
adventDay = 4
weight = 4
headerStyle = "small bg-dark gradient-blue-purple-270"
image = "/images/advent/day-04.webp"
imageAlt = "Agentic Orchestrator: the agentic-orchestrator.netlify.app home page"
phone = "/images/work/agentic-orchestrator-phone.webp"
phoneAlt = "The Agentic Orchestrator home page on a phone"
link = "https://agentic-orchestrator.netlify.app/"
linkLabel = "Visit agentic-orchestrator.netlify.app"

lesson = "Write down why, not just what. The reason for a change is the part an agent, or a teammate, needs most."

[[links]]
  href = "https://github.com/ericthayer/agentic-orchestrator"
  label = "Source on GitHub"

[[story]]
  heading = "The problem"
  body = "Throwing loose prompts at a coding agent works for a to-do app. It falls apart on accessible, 3D-heavy design system work, where the agent has to respect standards it has never seen."

[[story]]
  heading = "The approach"
  body = "Rules first, then a spec for every component before any code: its props, how a screen reader handles it, and how its 3D scene is cleaned up. Each spec keeps a changelog of why things changed."

[[story]]
  heading = "Where it stands"
  body = "A Vite and React 19 starter with nine rule files, and a six-page site that explains the method, with page transitions and a small Spec Gate game."

[[process]]
  kind = "failed"
  heading = "Prompts without a contract"
  when = "January 2026"
  body = "Without a written spec the agent guessed, and it would undo yesterday's fixes the next day. Adding a changelog to each spec, with the reason for each change, is what stopped the same optimization from being reverted twice."

[[process]]
  kind = "iterated"
  heading = "Hand edits drifted from the specs"
  when = "January 2026"
  body = "When I changed a design by hand, such as button corner radius, the spec no longer matched the code. I started logging those as manual sync entries so the spec stayed the source of truth."

[[process]]
  kind = "failed"
  heading = "Visual testing in, then out, the same day"
  when = "January 2026"
  body = "I added Storybook with a hosted visual testing service to the pipeline and took the service out of the pipeline the same day. Storybook stayed for reviewing components in isolation."

[[process]]
  kind = "pivot"
  heading = "From one landing page to a site about the method"
  when = "November 2026"
  body = "The first version in January was a single landing page with a particle hero and 3D sections. In November I rebuilt it as a six-page site that teaches the workflow itself."

[[process]]
  kind = "iterated"
  heading = "Deep links returned errors"
  when = "November 2026"
  body = "Inner pages worked when you clicked through but failed when opened directly on Netlify. Serving page routes from index.html fixed it."

[[gallery]]
  src = "/images/advent/day-04-2.webp"
  alt = "Agentic Orchestrator: the Method page on agentic-orchestrator.netlify.app"

[[gallery]]
  src = "/images/advent/day-04-3.webp"
  alt = "Agentic Orchestrator: the Case study page on agentic-orchestrator.netlify.app"
+++
