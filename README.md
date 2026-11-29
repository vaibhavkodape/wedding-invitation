# Project Saptapadi

A luxury cinematic digital wedding invitation built with HTML, CSS, and Vanilla JavaScript.

---

## Vision

Project Saptapadi is not designed as a traditional wedding website.

It is a handcrafted digital experience inspired by luxury brands such as Rolls-Royce, Cartier, Aman Resorts and Apple.

The goal is to make every visitor feel like they are opening a premium royal wedding invitation.

---

## Theme

**Kasavu Ivory** (V3, branch `v3-photo-editorial`)

Built around the pre-wedding photographs: ivory cotton paper,
kasavu-saree gold borders and temple-arch photo frames.

- Ivory paper `#faf6ee`
- Kasavu gold `#a9853f`
- Ink `#2b2620`

Fonts: Cormorant Garamond (display), Jost (body), Tiro Devanagari Marathi.

Page flow: Cover → Hero → Invitation → Our Story (four chapters, one per shoot)
→ Saptapadi quote → Save the date & countdown → Gallery → Venue → RSVP → Footer.

## Photos

Camera originals go in `images/gallery/` (gitignored). Generate web versions with

```
swift tools/optimize-photos.swift images/gallery images/photos
```

then list them in `photos` inside `js/config.js`.

The previous **Royal Midnight** theme (navy, gold, burgundy) lives on `main`.

---

## Technology

- HTML5
- CSS3
- Vanilla JavaScript

No frameworks.

No Bootstrap.

No jQuery.

---

## Features

- Cinematic Opening Experience (V2 – In Progress)
- Hero Section
- Saptapadi Story
- Wedding Timeline
- Live Countdown
- Gallery
- Venue & Google Maps
- RSVP via WhatsApp
- Add to Calendar (.ics)
- Background Music
- Responsive Design

---

## Folder Structure

```
Wedding-Invitation/

├── index.html

├── README.md
├── DESIGN.md
├── ROADMAP.md

├── css/
│   ├── style.css
│   ├── intro.css
│   ├── hero.css
│   ├── timeline.css
│   ├── events.css
│   └── responsive.css

├── js/
│   ├── config.js
│   ├── main.js
│   ├── intro.js
│   ├── animation.js
│   ├── countdown.js
│   └── rsvp.js

├── images/
├── audio/
└── fonts/
```

---

## Current Status

Version 2.0

Currently rebuilding the opening experience with a luxury fullscreen invitation animation.

---

## Development Philosophy

Luxury comes from simplicity.

Every animation should feel intentional.

Every component should have a single responsibility.

Consistency is more important than decoration.