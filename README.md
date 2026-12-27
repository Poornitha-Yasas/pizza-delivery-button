# Pizza Delivery Button

> A warm artisan order button that morphs into an animated SVG street scene showing a pizza handoff and scooter delivery.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=flat-square&logo=greensock&logoColor=black)

---

## Overview

A dark, warm-toned glassmorphic order card for a Wood-Fired Margherita featuring a morphing **Place order** pill button driven by GSAP 3.12.5. Clicking it expands the button into a compact live-tracking card where a pizzeria door swings open, a steaming pizza box arcs into a scooter's insulated carrier, and the courier speeds down a scrolling street before folding back into a confirmed state.

## Features

- **Morphing Order Button** — Transitions from a `320px × 64px` cream pill (`#f2eadc`) into a `440px × 268px` dark tracking card (responsive down to `290px`) using `expo.inOut` easing, then collapses into a checkmark confirmation pill.
- **Choreographed SVG Street Scene** — Inline `400×120` SVG animates glowing pizzeria windows, a hinged door, steaming pizza box arc toss, lifting insulated carrier lid, spinning scooter wheels, headlight cone, rider head nod, exhaust puffs, and a scrolling streetscape.
- **Synchronized Status Stepper & Live Pill** — Drives the top status badge (`Ready to order` → `Order confirmed` → `Picking up` → `On the way` → `Out for delivery`), a 4-stage progress track, and an `aria-live="polite"` caption directly from the GSAP timeline.
- **Replayable Order Counter** — Clicking **Order Again** (or the finished button) kills any running timeline, resets all animated layers, and increments the displayed order ID (`#4821`, `#4822`, …).
- **Tactile Hover Shimmer & Focus States** — Sweeps a soft highlight sheen across the idle button on hover and keeps keyboard navigation crisp with `:focus-visible` outlines.
- **Reduced-Motion Fallback** — Honors `prefers-reduced-motion: reduce` by fading straight to the completed confirmation state without the scooter sequence.

## Controls & Interactions

| Input / Control | Action |
| :--- | :--- |
| `Hover Place order` | Lifts the button slightly and sweeps a diagonal shimmer highlight across the pill |
| `Click Place order` | Morphs the button into the tracking card and plays the order, handoff, and delivery timeline |
| `Click completed button` | Resets all layers, increments the order number, and returns to the idle **Place order** state |
| `Click Order Again` | Resets the demo, increments the order number, and returns focus to the order button |
| `Resize window` | Recalculates the idle button width dynamically to fit its container (up to `320px`) |

## Project Structure

```text
pizza-delivery-button/
├── index.html   # Order summary card, morphing button markup, inline SVG street scene, and GSAP CDN script
├── style.css    # Warm artisan dark palette, glassmorphic card, shimmer hover, stepper, and responsive styles
├── script.js    # GSAP master timeline choreography, SVG wheel/handoff animations, and stepper state sync
└── README.md    # Project documentation
```

## Getting Started

No build step or package installation required. *(Requires an internet connection to load GSAP 3.12.5 from jsDelivr CDN.)*

1. **Open directly**: Open `index.html` in any modern browser.
2. **Local server** (optional, from this folder):
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000`.

## Tech Stack

- **HTML5** — Semantic `<main>`, `<section>`, `<header>`, `<button>`, `aria-live="polite"` caption region, and a layered inline `<svg>` scene with `<linearGradient>` definitions.
- **CSS3** — Custom properties for the warm dark palette, frosted `backdrop-filter` stage card, radial dot-grid backdrop, pulsing live indicator dot, responsive `@media (max-width: 480px)` layout, and `prefers-reduced-motion` rules.
- **JavaScript (ES6+)** — GSAP `3.12.5` (via jsDelivr CDN) timeline choreography, SVG `svgOrigin` transforms, wheel rotation math, `matchMedia` reduced-motion detection, and synchronized stepper/state controls.
