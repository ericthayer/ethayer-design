+++
title = "Denver Museum of Nature & Science · Client Work · Eric Thayer"
type = "work"
headline = "Denver Museum of Nature & Science"
tagline = "Display patterns for a very wide public."
summary = "Front-end development and an inclusive pattern library for the Denver Museum of Nature & Science."
clientName = "Denver Museum of Nature & Science"
when = "2018"
role = "Front-end development"
workType = "Freelance"
stack = ["Front end", "Pattern library", "Accessibility"]
color = "#8DB600"
weight = 6
headerStyle = "small bg-dark gradient-blue-purple-270"
image = "/images/clients/dmns-hero.webp"
imageAlt = "Denver Museum of Nature & Science: the home page"
phone = "/images/clients/dmns-phone.webp"
phoneAlt = "The museum home page on a phone"
link = "https://dmns.netlify.app/"
linkLabel = "View the Build"

processStyle = "notes"
processTitle = "Notes from the build"
lesson = "A pattern library is only finished when the people filling it in can use it without asking me."

[[story]]
  heading = "The audience"
  body = "A natural history museum serves everyone: school groups, members, tourists, people using screen readers. The display patterns had to work for all of them, so accessibility came first."

[[story]]
  heading = "What I built"
  body = "The front end for the museum's new site, built ahead of its October 29, 2018 launch, and a pattern library that documents every piece of it."

[[story]]
  heading = "Delivered"
  body = "The build shipped with its pattern library. The library carries its own version number, v0.26.1 at its last release, so the team could see what changed between drops."

[[links]]
  href = "https://dmns.netlify.app/pattern-library/"
  label = "Pattern Library"

[[gallery]]
  src = "/images/clients/dmns-patterns-desk.webp"
  alt = "The pattern library's Elements page, with the type stack"
  width = 1280
  height = 720

[[process]]
  kind = "held"
  heading = "Accessible by default"
  when = "2018"
  body = "Patterns were built accessible from the start rather than checked at the end: a skip link, real heading levels and labeled controls in every component."

[[process]]
  kind = "iterated"
  heading = "Versioned, not overwritten"
  when = "2018"
  body = "The library went through numbered releases up to v0.26.1. A change to a pattern got a new version instead of quietly replacing the old one."

[[gallery]]
  src = "/images/clients/dmns-colors.webp"
  alt = "The pattern library Colors page: twelve swatches with their hex values"
  width = 1280
  height = 720

[[gallery]]
  src = "/images/clients/dmns-feature-card.webp"
  alt = "The Feature Card component, showing the North Atrium event space"
  width = 1280
  height = 720

+++

## What's in the pattern library

The library splits into **Elements**, the parts that can't be broken down further, and **Components**, which are built from them.

- **Elements:** color (twelve swatches with hex values), typography (Galaxie Polaris in two weights, with Futura Bold for display), headings, titles, labels, buttons and actions
- **Components:** banners, bars, cards, carousels, features, filters, media, menus, tables, tabs and text, each shown with real museum content such as the North Atrium event card and an exhibition FAQ

## Placeholders that carry the spec

Image slots in the library are labeled with their ratio and size, for example "16:9 · MD · 1250 × 704". Whoever filled a slot saw the crop and the size without having to ask.
