+++
title = "Motion UI · Case Study · Eric Thayer"
headline = "Motion UI"
tagline = "A field guide to the View Transitions API."
summary = "VT/LAB, a field guide to the View Transitions API: ten interactive experiments with real browser transitions, accessible patterns and copyable code."
when = "November 2026"
role = "Design + build"
stack = ["View Transitions", "Motion", "CSS"]
glyph = "VT"
color = "#3CBCFC"
adventDay = 8
weight = 6
headerStyle = "small bg-dark gradient-blue-purple-270"
image = "/images/advent/day-08.webp"
imageAlt = "Motion UI: the motion-ui.netlify.app home page"
phone = "/images/work/motion-ui-phone.webp"
phoneAlt = "The Motion UI home page on a phone"
link = "https://motion-ui.netlify.app/"
linkLabel = "Visit motion-ui.netlify.app"

lesson = "Every animation needs a no-animation version that still works. Building that first made the motion easier to get right."

[[links]]
  href = "https://github.com/ericthayer/view-transitions"
  label = "Source on GitHub"

[[story]]
  heading = "The goal"
  body = "A hands-on field guide to the View Transitions API that shows the accessible way to use it, not just the flashy one."

[[story]]
  heading = "What's in it"
  body = "Ten experiments with real browser transitions, from shared-element expansion to cancelable async content, each with code you can copy."

[[story]]
  heading = "The guardrails"
  body = "Every experiment has a reduced-motion path and a simulated no-support mode, and both still apply the change, just without the animation."

[[process]]
  kind = "iterated"
  heading = "Async content that can fail"
  when = "October 2026"
  body = "The async experiment keeps the old content visible while loading, and a simulated failure keeps the last result and lets you retry instead of leaving a blank panel."

[[process]]
  kind = "held"
  heading = "Honest about test coverage"
  when = "October 2026"
  body = "The QA notes say plainly that testing covered one browser, keyboard paths and 390px layouts, not a full cross-browser or screen reader audit."

[[process]]
  kind = "iterated"
  heading = "Theme default, decided twice"
  when = "October to November 2026"
  body = "The dark theme first followed the system setting until you changed it. In November I made dark the default, with a saved choice still taking priority."

[[process]]
  kind = "failed"
  heading = "Snapshots escaped the preview"
  when = "November 2026"
  body = "Native transition snapshots and the pagination slide drew outside the preview frame, and the frame's border disappeared mid-transition. Both had to be contained."

[[gallery]]
  src = "/images/advent/day-08-2.webp"
  alt = "Motion UI: the Mechanics section, one update in three moments"

[[gallery]]
  src = "/images/advent/day-08-3.webp"
  alt = "Motion UI: the Workbench with the Gallery swap experiment and its code"
+++
