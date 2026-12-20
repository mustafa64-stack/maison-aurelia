<div align="center">

# MAISON AURELIA — Moonlit Nocturne
### Haute Joaillerie & Interactive 3D Bespoke Atelier

**PS Reveal: Creative UI & Animations Challenge (6 Hours) · Team Harbour**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-b8ccf5?style=for-the-badge)](https://mustafa64-stack.github.io/maison-aurelia/)
[![Three.js WebGL](https://img.shields.io/badge/3D%20Engine-Three.js%20PBR-0b0f1a?style=for-the-badge)](https://threejs.org/)
[![Pure CSS & Canvas](https://img.shields.io/badge/Motion-60fps%20Canvas%20%26%20CSS-5d73a6?style=for-the-badge)](#creative-ui--animation-highlights)

<br />

<img src="assets/hero-collar.jpg" alt="Maison Aurelia Sovereign Collar" width="760" />

</div>

---

## Live Experience

- **Live Website:** [https://mustafa64-stack.github.io/maison-aurelia/](https://mustafa64-stack.github.io/maison-aurelia/)
- **Repository:** [https://github.com/mustafa64-stack/maison-aurelia](https://github.com/mustafa64-stack/maison-aurelia)

---

## Design Direction: *Moonlit Nocturne*

Built for a 6-hour **Creative UI & Animations** competition, **Maison Aurelia** pairs a nocturnal obsidian-and-moonlight palette (`#05070e`, `#b8ccf5`, `#eef2fa`) with editorial serif typography (`Cormorant Garamond` with cap-height lining numerals + `Plus Jakarta Sans`), bespoke campaign imagery, and tactile real-time 3D interactions.

---

## Creative UI & Animation Highlights

| Feature | Implementation | Where to Try It |
|---|---|---|
| **1. Real-Time 3D Bespoke Ring Studio** | **Three.js WebGL PBR** (`MeshStandardMaterial` & `MeshPhysicalMaterial`) with `RoomEnvironment` studio reflections, `ACESFilmicToneMapping`, `OrbitControls` (360° drag + auto-spin), 128-segment comfort-fit torus band, 4 sculpted prongs, 10 pavé shoulder diamonds, and live **Metal / Gemstone / Cut / Carat (`1.5–5.0 ct`) / Engraving** customization. | `#bespoke` |
| **2. Silk Curtain Preloader & Kinetic Hero** | Split-curtain opening reveal with monogram crest (`MA`), live counter (`00` → `100`), staggered headline entrance, rotating circular SVG seal, and drifting volumetric lunar orb. | `#hero` |
| **3. Interactive 2.2× Jeweler's Loupe & 3D Card Tilt** | Pointer-tracked magnifying loupe lens with crosshairs and carat readout over the Sovereign Collar, paired with perspective 3D tilt and diagonal glint sweeps. | `#hero` & `#collections` |
| **4. Asymmetric Couture Lookbook & Sparkle Bursts** | Staggered 2-column editorial grid with category filter pills, cursor-triggered 4-point `.sparkle-burst` glints, and a Quick-View Atelier modal featuring per-piece **Brilliance / Fire Dispersion / Scintillation** bars. | `#collections` |
| **5. Blueprint-to-22K Drag-Reveal Slider** | Interactive `clip-path` + pointer/keyboard divider comparing the Moonlit CAD wireframe blueprint against the finished 22K gold collar. | Anatomy of Light section |
| **6. Inertia Horizontal Couture Runway** | Momentum-based drag-to-scroll gallery with velocity-driven `skewX()` physics across 5 visual studies. | `#runway` |
| **7. Real-Time 3D Diamond Prism Lab** | Mathematical 58-facet 3D brilliant-cut diamond rendered on `<canvas>` with Painter's Algorithm depth-sorting, Fresnel shading, and cursor-controlled spectral dispersion rays. | `#prism-lab` |
| **8. Sticky Craftsmanship Storyteller & Lunar Dial** | Scroll-animated SVG diamond blueprint synchronized with 3 atelier chapters and a live **Lunar Phase Dial** (`☽` → `◑` → `○`). | `#atelier` |
| **9. Holographic Collector Dossier & Web Audio Chime** | Mints a 3D mouse-tilting foil certificate (`N° MA-2026-088`) reflecting your custom ring specs, plus an opt-in **Sound On / Off** Web Audio API harmonic chime in the header. | Header & `#bespoke` |

---

## Gallery Preview

<div align="center">

| Lumière Step-Cut Ring | Jardin de Muzo Drops | Soleil Baguette Cuff | L'Atelier |
| :---: | :---: | :---: | :---: |
| <img src="assets/solitaire-ring.jpg" width="180" /> | <img src="assets/emerald-earrings.jpg" width="180" /> | <img src="assets/gold-cuff.jpg" width="180" /> | <img src="assets/atelier-craft.jpg" width="180" /> |

</div>

---

## Project Structure

```text
maison-aurelia/
├── index.html          # Semantic structure, Three.js importmap & bespoke controls
├── styles.css          # Moonlit Nocturne design tokens, animations & responsive layout
├── app.js              # Preloader, cursor, stardust canvas, loupe, runway, slider & modal
├── bespoke3d.js        # Three.js WebGL PBR 3D ring configurator & OrbitControls
├── assets/             # Bespoke luxury campaign photography (5 editorial shots)
├── .nojekyll           # Direct static asset serving on GitHub Pages
└── README.md
```

---

## Running Locally

No build step required — serve with any static server so ES modules (`bespoke3d.js`) load cleanly:

```bash
# Example using Python or VS Code Live Server
python -m http.server 8080
# Open http://localhost:8080
```

---

<div align="center">

**Built for Creative UI & Animations · Team Harbour**

</div>
