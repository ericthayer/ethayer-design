+++
# Client or product work at /clients/{{ .Name }}/. Create one with:
#   npm run new clients/client-name.md
# Delete the "draft" line to publish it. Drafts show in `npm run dev` and on
# pull request previews only. `npm test` lists anything required that's missing.
draft = true
type = "work"
title = "{{ replace .Name "-" " " | title }} · Client Work · Eric Thayer"
headline = "{{ replace .Name "-" " " | title }}"
clientName = ""
workType = ""  # Freelance, Contract or Full-time
tagline = ""   # one short sentence; on the card, under the page title
summary = ""   # two or three sentences: what it is, who it's for, what you did
when = "{{ now.Format "January 2006" }}"
role = ""      # e.g. "Design + build"
stack = []     # up to three; shown as Focus
topics = []    # industry words for search_projects, e.g. "banking"
color = "#663399"   # accent for lines and links
weight = 100   # order on the Product tab, lowest first
headerStyle = "small bg-dark hero-graphite"
image = ""     # 1280×720 .webp in static/images/, e.g. "/images/clients/name.webp"; also the link preview
imageAlt = ""  # what the picture shows
# phone = "/images/clients/name-phone.webp"   # 600×1298, overlaps the main picture
# phoneAlt = ""
# link = "https://"
# linkLabel = "Visit Live Site"
# lesson = ""   # "What I'd keep": one or two sentences
# quoteBy = ""  # a name from data/testimonials.toml, exactly as written there

# Three story blocks: the problem, what you did, where it stands.
[[story]]
  heading = ""
  body = ""
[[story]]
  heading = ""
  body = ""
[[story]]
  heading = ""
  body = ""

# Measured results only. Delete this block if there are none.
# [[results]]
#   value = "40%"
#   label = "less time to build features"

# How it went. processStyle: log (kinds shown as labels), decisions (rows),
# cards or notes. kind: failed, pivot, iterated or held.
# processStyle = "decisions"
# processTitle = "Decisions that shaped it"
# [[process]]
#   kind = "pivot"
#   heading = ""
#   when = ""
#   body = ""

# More pictures. The first sits above the process section, the rest below it.
# [[gallery]]
#   src = "/images/clients/name-2.webp"
#   alt = ""
#   width = 1280
#   height = 720

# Buttons at the end. Without these, the page links to the résumé and Contact.
# [[next]]
#   label = ""
#   href = ""
+++
