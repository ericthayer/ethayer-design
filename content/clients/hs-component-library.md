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
headerStyle = "small bg-dark hero-graphite hero-pattern pattern-modules"
image = "/images/clients/hs-hero.webp"
imageAlt = "Health Scholars Component Library: the HSPagination docs page in Storybook"

processStyle = "log"
processTitle = "How it went"
processIntro = "Three foundations in five years, from my year-by-year notes."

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
  heading = "First commit: the brand and a calendar"
  when = "2018"
  body = "The library started as Sim UI, a Laravel and Vue design system. My first contribution was the brand assets and the calendar component SimCore used to schedule training, along with my first Blade templates."

[[process]]
  kind = "pivot"
  heading = "We stopped building on the legacy library"
  when = "2020"
  body = "We discontinued the legacy platform and its web component library and planned the next version. New apps got a web app theme built on Vuetify, starting with the Intent Keyword Manager on a GraphQL and Hasura back end, our first small service instead of one app that did everything."

[[process]]
  kind = "iterated"
  heading = "Navigation without Laravel"
  when = "2020"
  body = "Assignment Manager needed the platform to run on Vue components only, so the main navigation template had to be refactored to work without Laravel."

[[process]]
  kind = "iterated"
  heading = "New app, old platform"
  when = "2021"
  body = "After a Vuetify upgrade, we exported the Entitlement Manager as a web component so customers still on the legacy platform could use it inside the screens they already had."

[[process]]
  kind = "held"
  heading = "One foundation for web, VR and marketing"
  when = "2021"
  body = "I planned a shared foundation, modeled on how Spotify organized its design system, with tokens that the web, VR and marketing teams would each build from. The target for the first web release was Q2 2022."

[[process]]
  kind = "iterated"
  heading = "Vuetify underneath, our API on top"
  when = "2022"
  body = "Components wrap Vuetify, so they inherit its behavior and accessibility, but teams use Health Scholars names and props. What sits underneath can change without breaking the apps."

[[process]]
  kind = "held"
  heading = "Docs are part of the component"
  when = "2022"
  body = "The library went live in Storybook at v0.1.0. A component wasn't done until its page was: a description, a props table with defaults, and live controls."

[[links]]
  href = "/timeline/health-scholars/"
  label = "Read the Full Health Scholars Story"

[[gallery]]
  src = "/media/clients/hs-sim-ui-poster.webp"
  alt = "Sim UI in 2018: the logo, color and component pages of the first library"
  width = 1280
  height = 720
  video = "/media/clients/hs-sim-ui.webm"
  videoMp4 = "/media/clients/hs-sim-ui.mp4"

[[gallery]]
  src = "/images/clients/hs-design-system.webp"
  alt = "The Storybook home page at v0.1.0, with Elements, Components, Modules and Templates in the sidebar"
  width = 1280
  height = 720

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
