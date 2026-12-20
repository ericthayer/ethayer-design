+++
walkthroughs = true
topics = ["marine", "recreation"]
title = "Slack Water · Case Study · Eric Thayer"
headline = "Slack Water"
tagline = "A tide app that works offline."
summary = "A tide app built on the Slack Water design system, with offline support and end-to-end and axe tests. Motion and water set the direction; performance and WCAG 2.2 AA come first."
when = "October 2026"
role = "Design + build"
stack = ["PWA", "WCAG 2.2 AA", "Offline"]
glyph = "SW"
color = "#F878F8"
adventDay = 15
weight = 5
headerStyle = "small bg-dark hero-graphite hero-pattern pattern-tides"
image = "/images/advent/day-15.webp"
imageAlt = "Slack Water: the app-slack-water.netlify.app home page"
phone = "/images/work/slack-water-phone.webp"
phoneAlt = "The Slack Water app on a phone"
link = "https://app-slack-water.netlify.app/"
linkLabel = "Visit the Brand Guide"

lesson = "Pick the platform you can verify. A faster app you can test beats a native one you can't."

processStyle = "decisions"
processTitle = "The calls that shaped it"
[[links]]
  href = "https://app-slack-water.netlify.app/app/"
  label = "Visit the Slack Water App"

[[links]]
  href = "https://github.com/ericthayer/slack-water"
  label = "Source on GitHub"

[[story]]
  heading = "The brief"
  body = "A tide app where web performance and WCAG 2.2 AA come before everything else, with motion and water as the visual direction."

[[story]]
  heading = "The platform call"
  body = "Strict TypeScript and native Web Components as an installable web app, with no runtime dependencies and a small hand-written service worker for offline use at sea."

[[story]]
  heading = "Today"
  body = "Live with its own design system, end-to-end and axe tests, and tide predictions from NOAA."

[[process]]
  kind = "pivot"
  heading = "Native first, until it could not be checked"
  when = "October 2026"
  body = "The brief preferred a native Expo app. The build ran where there was no simulator and no device, so a native app could compile but could not be run, screen-read or measured. I wrote that down in a decision record and chose a web app instead, with Capacitor or Expo as the path back if store distribution is ever needed."

[[process]]
  kind = "held"
  heading = "No framework for three views"
  when = "October 2026"
  body = "React would have added about 60 KB before any app code, for one screen and a search dialog. Lit was also ruled out because the app did not need its templating."

[[process]]
  kind = "failed"
  heading = "Tides on the wrong day"
  when = "October 2026"
  body = "Review found that on daylight saving nights the hour around midnight landed on the wrong local day, and stations at UTC+10 such as Guam ran out of data before day seven. I fixed the time math with a regression test and widened the data request."

[[process]]
  kind = "iterated"
  heading = "Offline updates that did not update"
  when = "October 2026"
  body = "A deploy that only changed station data or icons did not refresh the service worker. The cache version now hashes every built file."

[[gallery]]
  src = "/images/work/slack-water-1.webp"
  slice = "/images/work/slack-water-1-mobile.webp"
  video = "/images/work/slack-water-1.webm"
  alt = "Search for a tide station by name in San Francisco Bay."

[[gallery]]
  src = "/images/work/slack-water-2.webp"
  slice = "/images/work/slack-water-2-mobile.webp"
  video = "/images/work/slack-water-2.webm"
  alt = "Scroll through the tide charts, colors and typography in the brand guide."
+++
