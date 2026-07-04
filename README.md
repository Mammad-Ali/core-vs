# CORE//VS — CPU & GPU Comparison Lab

> A futuristic, cyberpunk-themed single-page application for comparing desktop CPUs and GPUs side-by-side — with live winner highlighting, benchmark visualizations, and a fully custom cursor experience.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white&labelColor=0b0f19)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white&labelColor=0b0f19)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white&labelColor=0b0f19)
![License](https://img.shields.io/badge/status-portfolio_project-a855f7?labelColor=0b0f19)

**🔗 Live demo:** _coming soon_ <!-- Replace with your deployment URL, e.g. https://core-vs.vercel.app -->

---

## Overview

CORE//VS is a "silicon duel lab": pick two to four flagship processors or graphics cards, and the app renders a dynamic comparison matrix where the superior spec in every row lights up in emerald — including *lower-is-better* metrics like TDP and process node, which are scored correctly. All hardware data is embedded as a mock dataset, so the app is fully functional offline with zero backend.

The interface follows a **tech-avant-garde / cyberpunk** design language: a deep-space `#0b0f19` background, glassmorphism panels with ultra-thin glowing borders, neon accents in cyber-purple, electric blue, and emerald, and a mouse-tracking glow that physically illuminates the UI as you move.

## Key Features

### 🖱️ Interactive custom cursor
- A large **radial glow** drifts behind the pointer with eased inertia, illuminating nearby panels
- A crisp **neon dot + trailing ring** follows the cursor for a tactile, sci-fi feel
- Every glass panel has a **cursor-reactive spotlight** — an inner radial highlight that tracks the mouse via CSS variables
- Implemented with `requestAnimationFrame` and refs — **zero React re-renders** on mouse move
- Automatically disabled on touch devices and under `prefers-reduced-motion`

### ⚔️ Comparison matrix with winner highlights
- **2–4 dynamic slots** per category, side-by-side
- **CPUs:** cores/threads, base/boost clock, architecture, L3 cache, TDP, process node, plus Cinebench-style single/multi-core scores and a gaming index rendered as animated progress bars
- **GPUs:** VRAM size/type, boost clock, memory bus, RT cores, TGP, architecture, plus estimated FPS in *Cyberpunk 2077*, *CoD: Warzone*, and *Alan Wake 2*
- The best value in each row gets an **emerald glow, crown icon, and tinted cell**; power draw and process node correctly treat *lower* as the win; dead-heat ties highlight nobody
- Sticky first column + contained horizontal scroll keep the matrix readable on phones

### 🔍 Autocomplete search
- Instant fuzzy filtering over the active category with brand chips and quick-spec previews
- Full keyboard support: `↑` / `↓` to navigate, `Enter` to add, `Esc` to dismiss
- Already-selected devices are excluded; quick-add chips surface remaining hardware

### 🎛️ Slick category toggle
- CPU / GPU switch with a sliding neon indicator; each category keeps its own selection state

### ✨ Design & UX
- Glassmorphism cards (`backdrop-blur`) with subtle neon strokes and hover micro-interactions (`transition-all duration-300`)
- Animated gradient hero headline, aurora background blobs, engineering-grid backdrop
- Fully responsive: 375 px → 1440 px+, no horizontal body scroll
- Accessible: ARIA roles for the combobox/listbox and data table, visible focus rings, `aria-label`s on icon buttons, reduced-motion support

## Tech Stack

| Layer | Technology |
|---|---|
| UI framework | **React 19** (functional components + hooks) |
| Build tool | **Vite 7** |
| Styling | **Tailwind CSS 4** (`@theme` design tokens) |
| Icons | **Lucide React** |
| Animations | Pure CSS keyframes & Tailwind transitions — no animation library needed |
| Fonts | Space Grotesk · Inter · JetBrains Mono |
| Data | Embedded mock dataset (5 CPUs, 5 GPUs) — no backend |

## Getting Started

```bash
# 1. Clone
git clone https://github.com/Mammad-Ali/core-vs.git
cd core-vs

# 2. Install dependencies
npm install

# 3. Run the dev server
npm run dev          # → http://localhost:5173

# Production build & preview
npm run build
npm run preview
```

## Project Structure

```
core-vs/
├── index.html                     # Fonts, meta, root
├── vite.config.js                 # Vite + React + Tailwind plugins
└── src/
    ├── main.jsx                   # Entry point
    ├── index.css                  # Design tokens, keyframes, glass & spotlight styles
    ├── App.jsx                    # State, layout, backdrop, footer
    ├── data/
    │   └── hardware.js            # Mock CPU/GPU database + brand styling
    └── components/
        ├── CursorGlow.jsx         # Custom cursor follower (glow + dot + ring)
        ├── SpotlightPanel.jsx     # Cursor-reactive glass panel
        ├── Header.jsx             # Brand, CPU/GPU toggle, GitHub link
        ├── Hero.jsx               # Gradient headline + stats strip
        ├── SearchBar.jsx          # Autocomplete with keyboard navigation
        ├── CompareCard.jsx        # Device slot cards + "add slot" card
        └── DataMatrix.jsx         # Comparison grid, winner logic, benchmark bars
```

## Design System

| Token | Value | Role |
|---|---|---|
| `void` | `#0b0f19` | Deep-space background |
| `cyber` | `#a855f7` | Cyber-purple accent |
| `volt` | `#38bdf8` | Electric-blue accent |
| `ember` | `#34d399` | Emerald — winning stats |

## Notes

- All hardware figures are **mock data**, representative of public launch specs and typical review benchmarks; they are embedded in [`src/data/hardware.js`](src/data/hardware.js) and easy to extend — add an object to the `CPUS` or `GPUS` array and it immediately appears in search.
- Winner detection lives in `DataMatrix.jsx` (`winnersOf`) and is driven by declarative row configs (`better: 'high' | 'low'`), so new spec rows are one-liners.

---

Built with ⚡ by [Mammad-Ali](https://github.com/Mammad-Ali)
