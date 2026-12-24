+++
title = "Slab16 · Case Study · Eric Thayer"
type = "work"
headline = "Slab16"
tagline = "A sixteen-pad sampler in the browser."
summary = "Slab16 puts a sampler, sequencer and recorder on one screen. You can start with a sound from your microphone and leave with a beat in a WAV file."
when = "2026"
role = "Design + build"
stack = ["Web Audio", "TypeScript", "Sequencing"]
color = "#456384"
weight = 11
headerStyle = "small bg-dark hero-graphite hero-pattern pattern-modules"
image = "/images/projects/slab16.webp"
imageAlt = "Slab16 sampler with a waveform display and sixteen performance pads"
phone = "/images/projects/slab16-phone.webp"
phoneAlt = "The Slab16 pads and transport controls on a phone"
link = "https://slab16.netlify.app/"
linkLabel = "Play Slab16"

processStyle = "decisions"
processTitle = "What playing it turned up"
processIntro = "Fixes from the first days of the build."

[[links]]
  href = "https://github.com/ericthayer/slab16"
  label = "Source on GitHub"

[[story]]
  heading = "From sound to pad"
  body = "Load a sample or record one, then assign it to a pad. The waveform above the pads shows the sound you’re working on."

[[story]]
  heading = "Build a loop"
  body = "Tap out a rhythm and use the sequencer to change its timing. Export the loop as audio to keep working in another app."

[[story]]
  heading = "Switch to keys"
  body = "A second view plays the selected pad across a piano keyboard for basslines, chords and melodies. Both views share the same project, so playback and recording carry on when you swap."

[[process]]
  kind = "failed"
  heading = "Silent on iPhone"
  when = "November 2026"
  body = "Safari on iOS only lets a page start audio at the end of a tap, and the app was starting it on touch-down. It now listens for either end of the tap and keeps trying until the sound is running."

[[process]]
  kind = "iterated"
  heading = "The tour moved too fast"
  when = "November 2026"
  body = "The guided tour used to advance as soon as you finished a step, so the instructions vanished while you were still following them. Now a finished step is marked done and waits for you to press Next."

[[process]]
  kind = "iterated"
  heading = "“Not allowed” isn’t an answer"
  when = "November 2026"
  body = "Browsers report most microphone failures as the same error. Slab16 now works out the likely cause, such as a blocked site, a system privacy setting or a missing device, and says so on the record page."

[[gallery]]
  src = "/images/projects/slab16-2.webp"
  alt = "Step edit: the pads become the steps of the bar"
  width = 1280
  height = 720

[[gallery]]
  src = "/images/projects/slab16-3.webp"
  alt = "The keyboard view, playing the selected pad across three octaves"
  width = 1280
  height = 720
+++
