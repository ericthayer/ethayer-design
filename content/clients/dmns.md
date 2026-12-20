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
headerStyle = "small bg-dark hero-graphite hero-pattern pattern-orbit"
image = "/images/clients/dmns-hero.webp"
imageAlt = "Denver Museum of Nature & Science: the home page"
phone = "/images/clients/dmns-phone.webp"
phoneAlt = "The museum home page on a phone"
link = "https://dmns.netlify.app/"
linkLabel = "View the Build"

processStyle = "log"
processTitle = "How it went"
processIntro = "From the commit history of the site and its pattern library."
lesson = "A pattern library is only finished when the people filling it in can use it without asking me."

[[story]]
  heading = "The audience"
  body = "A natural history museum serves everyone: school groups, members, tourists, people using screen readers. The display patterns had to work for all of them, so accessibility came first."

[[story]]
  heading = "What I built"
  body = "The front end for the museum's new site, which went public in November 2018, and a pattern library that documents every piece of it."

[[story]]
  heading = "Delivered"
  body = "The build shipped with its pattern library. Every release carried a version number, from v0.24.1 at the first public build to v0.34.0 in January 2019, so the team could see what changed between drops."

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
  kind = "failed"
  heading = "The offline cache fought every deploy"
  when = "September to November 2018"
  body = "The first build registered a service worker so pages would load offline. It kept serving old styles and scripts, and one September day went to a run of cache fixes and test pushes, including renaming the files it cached. In November, during the launch fixes, I took the service worker out."

[[process]]
  kind = "pivot"
  heading = "The build moved into the museum's repository"
  when = "November 2018"
  body = "Development started in my own repository. At v0.24.1 it moved into the museum's creative tech repository, and every release after that shipped from there."

[[process]]
  kind = "iterated"
  heading = "Phones zoomed into the search box"
  when = "November 2018"
  body = "iOS Safari zooms the page when you tap into a field with text under 16px. I set the search field to 1rem and rebalanced its padding so the menu stayed put."

[[process]]
  kind = "iterated"
  heading = "Five render fixes in one afternoon"
  when = "November 2018"
  body = "After v0.26.0, the site and the pattern library switched between a prebuilt stylesheet and Hugo's asset pipeline across five commits named \"render fix\" before both settled on the pipeline."

[[process]]
  kind = "iterated"
  heading = "Internet Explorer, after launch"
  when = "January 2019"
  body = "Two months after launch I spent a week on IE11 and Edge: a browser class on the page root, padding fallbacks where vmax and vmin broke, an object-fit polyfill for cropped images, and a Safari grid bug in the main menu. That work shipped as v0.34.0."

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
