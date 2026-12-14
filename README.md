# DreamHouse 3D — Lotus Courtyard Villa

An interactive 3D architectural visualization built with **React**, **TypeScript**, **Vite**, **Three.js**, **React Three Fiber**, and **Drei**.

## Architectural Highlights

- **Pure Black Presentation Stage**: Dramatic architectural lighting with soft shadows, reflections, and warm heritage materials on a `#000000` background.
- **Ground Floor**:
  - Grand double-height teak & glass main entrance doors (animated open/close) leading into an inlaid marble mandala foyer with chandelier.
  - **Living / Room 1** (South-West): Hardwood floors, silk rug, velvet sofa, marble coffee table, credenza, wall paintings, and plants.
  - **Spacious Kitchen & Dining** (North-West): L-shaped marble countertops, teak cabinetry, brass chimney hood, central waterfall island with bar stools, and 6-seater dining table.
  - **Room 2** (East Wing): Heritage Majlis lounge with carved diwan daybed, center table, and floor-to-ceiling library shelving.
  - **Grand Double-Return Staircase**: Central marble-and-teak flight rising to a jali-screened mid-landing and splitting symmetrically to the first-floor corridors.
- **Open-to-Sky Central Lotus Courtyard**:
  - True open roof cutout revealing the sky above.
  - Reflective lotus pond with animated pink and white multi-petal lotus flowers, notched green lily pads, carved sandstone coping, plants, and lanterns.
- **First Floor**:
  - **Four Spacious Bedrooms** (`Bedroom 1`–`Bedroom 4`), each furnished with king beds, nightstands, wardrobes, en-suite vanity mirrors, wall art, chandeliers, and **its own attached private exterior balcony** with glass balustrades and patio seating.
  - **Upper Glass Corridors** wrapping around the courtyard void and double-height foyer overlook.

## Setup & Running Locally

1. Install **Node.js** (v18+ LTS).
2. Open a terminal in `dreamhouse-3d`:

```bash
npm install
npm run dev
```

3. Open the local Vite URL printed in the terminal (e.g. `http://localhost:5173`).
4. Build for production:

```bash
npm run build
npm run preview
```

## Controls & Interactive Modes

- **Exterior 360° Exploration**: Drag to orbit around all four elevations, scroll to zoom, and click **Reset** to return to the overview angle.
- **Interior Walkthrough (`Enter House`)**:
  - Smoothly opens the main entrance doors and walks you inside.
  - **Move**: `W A S D` or Arrow Keys.
  - **Look**: Drag mouse (or double-click canvas for Pointer Lock; press `Esc` to unlock).
  - Full collision detection prevents passing through walls, furniture, pond borders, or balcony railings, while allowing smooth climbing up the Grand Staircase to the First Floor and out onto all four Private Balconies.
  - Click **Exit to Exterior** to return outside.
- **Room Navigation Panel**: Click any of the 13 spaces (`Exterior View`, `Main Entrance`, `Living / Room 1`, `Room 2`, `Kitchen`, `Central Lotus Courtyard`, `Grand Staircase`, `Bedroom 1`–`Bedroom 4`, `Balconies`, `Upper Glass Corridor`) to glide directly there in either Orbit or Walkthrough mode.
- **Architecture Viewing Modes**: `Full House`, `Roof On / Off`, `Top View`, `Ground Floor`, `First Floor`, `Cutaway` (real 3D front-wall and roof section removal), `Interior Exploration`, `Daylight / Evening` lighting, and `Fullscreen`.
