+++
title = "Solving UX · Case Study · Eric Thayer"
headline = "Solving UX"
tagline = "Enterprise UI problems, audited and solved."
summary = "A pattern library of audited enterprise UI problems and their accessible, reusable React solutions, with an audit worksheet."
when = "November 2026"
role = "Design + build"
stack = ["Accessibility", "React", "Patterns"]
glyph = "UX"
color = "#0058F8"
adventDay = 3
weight = 3
headerStyle = "small bg-dark gradient-blue-purple-270"
image = "/images/advent/day-03.webp"
imageAlt = "Solving UX: the pattern library home page with categories and pattern cards"
phone = "/images/work/solving-ux-phone.webp"
phoneAlt = "The Solving UX home page on a phone"
link = "https://solving-ux.netlify.app/"
linkLabel = "Visit solving-ux.netlify.app"

lesson = "Showing the broken version first makes the case for the fix better than any guideline citation."

[[links]]
  href = "https://github.com/ericthayer/solving-ux"
  label = "Source on GitHub"

[[story]]
  heading = "The problem"
  body = "Enterprise products repeat the same accessibility failures: tours you can't reach, uploads that only work with drag and drop, forms that fail quietly."

[[story]]
  heading = "The approach"
  body = "Each pattern starts with a working demo of the failure, with a screen reader transcript and walkthrough, then the accessible React component that fixes it."

[[story]]
  heading = "Where it stands"
  body = "A public pattern library with an audit worksheet you can run on your own product."

[[process]]
  kind = "pivot"
  heading = "From client builds to one public site"
  when = "November 2026"
  body = "The library started as separate builds for each client, with demo data from lending. I replaced them with one client-neutral site, moved every demo to a neutral procurement domain, and redirected the old client paths."

[[process]]
  kind = "pivot"
  heading = "Replace the tour, don't fix it"
  when = "November 2026"
  body = "Instead of making coach-mark product tours accessible, the onboarding pattern replaces them with a checklist of real setup tasks that detects progress from use."

[[process]]
  kind = "iterated"
  heading = "Drag and drop as an extra, not the only way"
  when = "November 2026"
  body = "The file upload pattern makes the native file input the main path and treats dropping files as an enhancement, which covers WCAG 2.5.7 Dragging Movements."

[[process]]
  kind = "iterated"
  heading = "Patterns in the wrong drawer"
  when = "November 2026"
  body = "File upload and date range started under Forms. I moved them to Inputs and redirected the old URLs so shared links still work."

[[process]]
  kind = "failed"
  heading = "Parallel work collided on a number"
  when = "November 2026"
  body = "Several pattern branches each edited the same hard-coded pattern count in a test, so they conflicted on every merge. The test now reads the count from the pattern registry."

[[gallery]]
  src = "/images/advent/day-03-2.webp"
  alt = "Solving UX: the Audit worksheet for logging findings by severity"

[[gallery]]
  src = "/images/advent/day-03-3.webp"
  alt = "Solving UX: the annotated code walkthrough for the approval workflow pattern"
+++
