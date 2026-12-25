+++
title = "Mend · Product · Eric Thayer"
type = "work"
headline = "Mend"
tagline = "A private workspace for crisis recovery."
summary = "Mend helps people displaced by a fire or flood organize immediate needs, documents and follow-up tasks in a recovery plan."
when = "2026"
role = "Design + build"
stack = ["Local-first storage", "WebMCP", "Privacy"]
color = "#186459"
weight = -2
headerStyle = "small bg-dark hero-graphite hero-pattern pattern-modules"
image = "/images/projects/mend.webp"
imageAlt = "Mend workspace with options to start privately or explore a sample flood case"
phone = "/images/projects/mend-phone.webp"
phoneAlt = "The Mend sample flood case on a phone"
link = "https://mend-webmcp.netlify.app/"
linkLabel = "Explore Mend"

processStyle = "decisions"
processTitle = "Where the lines are"
processIntro = "The rules that keep the person in charge, from the project’s decision records and test runs."

[[links]]
  href = "https://github.com/ericthayer/mend"
  label = "Source on GitHub"

[[story]]
  heading = "Try it before sharing"
  body = "A sample flood case lets people explore the planner before entering personal details. A new case starts in local browser storage."

[[story]]
  heading = "Keep decisions with the person"
  body = "WebMCP tools help an assistant organize the case. A draft message stays separate from the decision to send it, so the person managing the recovery can review it first."

[[story]]
  heading = "Only a person can approve"
  body = "An assistant can stage a plan of up to six tasks, but the plan stays inactive until someone chooses a decision and confirms it. Mend has no tool for approving a plan or sending a message."

[[process]]
  kind = "held"
  heading = "No server, on purpose"
  when = "September 2026"
  body = "A recovery case holds housing, damage and landlord details, so it stays in the browser that created it. The cost is real: a case doesn’t sync between devices, and clearing browser storage deletes it."

[[process]]
  kind = "iterated"
  heading = "A deadline needs a source"
  when = "September 2026"
  body = "In a test run, the assistant staged a plan with a due date nobody had recorded. Mend rejected it. The assistant added the missing fact to the case, then staged a plan that passed."

[[process]]
  kind = "held"
  heading = "Unsafe means stop"
  when = "September 2026"
  body = "Mend is for recovery after the danger has passed. If a case is marked as needing immediate help, planning and drafting are both blocked."

[[gallery]]
  src = "/images/projects/mend-2.webp"
  alt = "A plan waiting for review. Nothing is active until the person confirms"
  width = 1280
  height = 720

[[gallery]]
  src = "/images/projects/mend-3.webp"
  alt = "The approved plan becomes a short list of next actions, with a history of who did what"
  width = 1280
  height = 720
+++
