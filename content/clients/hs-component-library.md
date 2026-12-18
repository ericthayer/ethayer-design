+++
title = "Health Scholars Component Library · Client Work · Eric Thayer"
type = "work"
headline = "Health Scholars Component Library"
tagline = "One library instead of six versions of the same UI."
summary = "A component library built with Vue.js and Vuetify and documented in Storybook, so Health Scholars' product teams could stop rebuilding the same interface in every app."
clientName = "Health Scholars"
when = "2017 to 2023"
role = "UI/UX designer + front-end developer"
workType = "Full-time"
stack = ["Vue.js", "Vuetify", "Storybook"]
color = "#2E7D32"
weight = 2
headerStyle = "small bg-dark gradient-blue-purple-270"
image = "/images/clients/hs-hero.webp"
imageAlt = "Health Scholars Component Library: the HSPagination docs page in Storybook"

processStyle = "cards"
processTitle = "Building it"

[[story]]
  heading = "Six apps, one interface"
  body = "Six web applications each shipped their own version of the same UI: buttons, alerts, pagination and the rest, built again every time."

[[story]]
  heading = "The library"
  body = "Vue.js components on Vuetify, each with a Storybook page covering what it does, its props and live controls to try them."

[[story]]
  heading = "What changed"
  body = "Product teams used shared, documented components instead of rebuilding them."

[[process]]
  kind = "iterated"
  heading = "Vuetify underneath, our API on top"
  when = "2017 to 2023"
  body = "Components wrap Vuetify, so they inherit its behavior and accessibility, but teams use Health Scholars names and props. What sits underneath can change without breaking the apps."

[[process]]
  kind = "held"
  heading = "Docs are part of the component"
  when = "2017 to 2023"
  body = "A component wasn't done until its Storybook page was: a description, a props table with defaults, and live controls."

+++

## How the library is organized

The Storybook follows the same layers as the design system:

- **Documentation:** home, getting started, usage and how to contribute
- **Elements:** the smallest parts, like buttons and radio inputs
- **Components:** alerts and alert stacks, autocomplete, banners, breadcrumbs, comboboxes, data tables, pagination and tooltips
- **Modules:** larger pieces such as the navbar and sidebar

Every component carries the HS prefix and its own page. HSPagination, for example, documents each label it renders (First, Prev, Next and Last), so teams can change the wording without touching the code.

## Part of a bigger system

The library sat alongside the brand and UI systems I set up for six web applications and ten VR simulation products at Health Scholars, including the Workbench developer platform.
