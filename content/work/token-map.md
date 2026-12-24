+++
title = "Token Map · Case Study · Eric Thayer"
type = "work"
headline = "Token Map"
tagline = "A design token playground on a transit map."
summary = "Schematic Paper turns a pocket transit diagram into a live test for design tokens. Change a value and watch the routes, stations and labels redraw."
when = "2026"
role = "Design + build"
stack = ["Design tokens", "Keyboard interaction", "Data visualization"]
color = "#ab3020"
weight = 4
headerStyle = "small bg-dark hero-graphite hero-pattern pattern-signal"
image = "/images/projects/token-map.webp"
imageAlt = "A three-color transit map beside its token controls"
phone = "/images/projects/token-map-phone.webp"
phoneAlt = "Token Map on a phone, with the controls in a bottom sheet"
link = "https://token-map.netlify.app/"
linkLabel = "Try Token Map"

processStyle = "cards"
processTitle = "The rules behind the map"

[[links]]
  href = "https://token-map.netlify.app/signal-room.html"
  label = "See Signal Room"

[[links]]
  href = "https://github.com/ericthayer/token-map"
  label = "Source on GitHub"

[[story]]
  heading = "Why a map?"
  body = "A color swatch can look fine on its own. Put it on a busy junction and you can see whether two routes are still easy to follow."

[[story]]
  heading = "Tune it by keyboard"
  body = "I kept the controls beside the diagram so you can step through values with the keyboard and compare each change in place."

[[story]]
  heading = "Two looks, one engine"
  body = "Signal Room is the same map as a dark control panel. Both pages run the same code, so comparing them is only ever about the visual direction."

[[process]]
  kind = "held"
  heading = "Three colors, no fourth"
  when = "October 2026"
  body = "The map has four lines and three colors. Each line gets its identity from stroke pattern and weight, so it never depends on telling hues apart."

[[process]]
  kind = "held"
  heading = "A refusal comes with a way out"
  when = "October 2026"
  body = "A color that would make text unreadable is blocked, and the nearest passing color is offered in its place. The picker, typed commands and saved themes all go through the same check."

[[process]]
  kind = "failed"
  heading = "The default red didn’t pass"
  when = "October 2026"
  body = "When I added the contrast check, the map’s own red came in at 4.36:1 against a 4.5:1 minimum. I moved it from #D7261E to #D3251D, which measures 4.51:1."

[[gallery]]
  src = "/images/projects/token-map-2.webp"
  alt = "A pale signal color is blocked at 1.77:1, with the nearest passing red offered"
  width = 1280
  height = 720

[[gallery]]
  src = "/images/projects/token-map-3.webp"
  alt = "Signal Room: the same network as an amber control panel"
  width = 1280
  height = 720
+++
