+++
walkthroughs = true
topics = ["small business", "compliance"]
title = "Univia · Case Study · Eric Thayer"
headline = "Univia"
tagline = "Web accessibility checks for small businesses."
summary = "A web accessibility app for small businesses: Lighthouse audits on desktop and mobile, a reader for ADA demand letters, and weekly monitoring with a fix tracker and a printable remediation record."
when = "November 2026"
role = "Product design + build"
stack = ["Accessibility", "WCAG 2.2", "React + MUI"]
glyph = "UV"
color = "#F83800"
adventDay = 1
weight = 1
headerStyle = "small bg-dark hero-graphite hero-pattern pattern-audit"
image = "/images/advent/day-01.webp"
imageAlt = "Univia: the audit performance dashboard"
phone = "/images/work/univia-phone.webp"
phoneAlt = "The Univia home page on a phone"
link = "https://univia.help/"
linkLabel = "Visit univia.help"

lesson = "Test with the messiest real input first. A clean sample PDF would have hidden the extractor bug for months."

processStyle = "log"
processTitle = "How it actually went"
processIntro = "Real documents and real bills found most of these."
[[links]]
  href = "https://github.com/ericthayer/univia"
  label = "Source on GitHub"

[[story]]
  heading = "Who it’s for"
  body = "Small businesses get ADA demand letters and rarely have anyone on staff who can read one, let alone fix the site it describes."

[[story]]
  heading = "What’s inside"
  body = "Lighthouse audits on desktop and mobile, a reader that turns a demand letter into plain language, weekly scans with email alerts, and a fix tracker. The printable remediation record is still in progress."

[[story]]
  heading = "Where it stands"
  body = "Live at univia.help with Free, Monitor and Agency plans. Over 400 commits since January 2026."

[[process]]
  kind = "iterated"
  heading = "Sign-in left the modal"
  when = "January 2026"
  body = "Sign-in started as a modal over the app. I replaced it with dedicated sign-up, sign-in and password recovery pages and added retry logic to the sign-in callback."

[[process]]
  kind = "failed"
  heading = "Release automation fought branch protection"
  when = "May to November 2026"
  body = "I moved releases to Release Please in May, then later re-added a step that committed version bumps straight to main. The branch rules rejected that push, and three release runs failed before I took the step out."

[[process]]
  kind = "failed"
  heading = "The letter reader read garbage"
  when = "November 2026"
  body = "My first PDF text extractor could not decompress content streams, so on a scanned letter it scraped binary noise out of the embedded image. The noise was long enough to pass the length check, and the analyzer reported \"Illegible/Corrupted Document\" for real letters. I reproduced it with a real scanned letter, then changed the analyzer to read PDFs as files and kept the extractor only as a fallback."

[[process]]
  kind = "pivot"
  heading = "Pricing came down to $9"
  when = "November 2026"
  body = "The first paid plan was Pro at $49 a month. I replaced it with Monitor at $9 a month per site, or $90 a year, with Free and Agency on either side. The internal plan ids stayed the same, so the change needed no database migration."

[[process]]
  kind = "iterated"
  heading = "Copy that matched the product"
  when = "November 2026"
  body = "The pricing FAQ claimed card and PayPal support that did not exist, and older copy promised unlimited audits. I rewrote it to list only what each plan includes today, with planned features labeled \"coming soon\"."

[[process]]
  kind = "iterated"
  heading = "One long URL broke the phone layout"
  when = "November 2026"
  body = "On phones the dashboard cards ran about 1,100px wide. An audited URL set to never wrap was setting the grid column's minimum width. The fix was a minimum of zero on single-column grids."

[[gallery]]
  src = "/images/work/univia-1.webp"
  slice = "/images/work/univia-1-mobile.webp"
  video = "/images/work/univia-1.webm"
  alt = "Review the demand letter upload screen in light and dark modes."

[[gallery]]
  src = "/images/work/univia-2.webp"
  slice = "/images/work/univia-2-mobile.webp"
  video = "/images/work/univia-2.webm"
  alt = "Explore the site audit form and the accessibility checks it covers."
+++
