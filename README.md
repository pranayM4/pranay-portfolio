# Pranay Ranjan — 3D Web Portfolio

Interactive 3D developer portfolio inspired by the monochrome HUD & WebGL particle-portrait aesthetic of Axevia, built with **React 19**, **TypeScript**, **Vite 6**, **Tailwind CSS v4**, and **Three.js / custom GLSL shaders**.

## Features

- **Three.js WebGL Instanced Particle Portrait**: Custom GLSL vertex & fragment shaders using 2D Simplex noise breathing, Z-depth reveal scattering, mouse/touch ripple velocity texture (`TouchTexture`), and 3D parallax tilt — isolated directly from Pranay's portrait onto a pure `#000000` void.
- **Layered Atmospheric Void**: 4×4px dot-matrix grid, diagonal cross-hatch overlay, animated SVG film grain, sweeping scanline band, and a 2D drifting constellation particle canvas.
- **Persistent HUD Chrome & System Config**: Custom difference cursor, preloader boot sequence, scramble-text navigation links, ambient Web Audio API drone toggle, live Bengaluru IST clock, and a global settings modal with **6 live theme presets** (`White`, `Cyan`, `Emerald`, `Amber`, `Rose`, `Violet`), render performance tiers (`High` / `Medium` / `Saver`), and a `PULSE 3D` mesh trigger.
- **4 Live Vercel Deployments Showcase**:
  1. **Medinex** — https://medinex-silk.vercel.app
  2. **Medinex Console** — https://medinex-console.vercel.app
  3. **CCD 3D Atlas** — https://ccd-ebon.vercel.app
  4. **Crave Food Store** — https://crave-food-store.vercel.app

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Author

- **Pranay Ranjan** — [@pranayM4](https://github.com/pranayM4)
- **LinkedIn**: https://www.linkedin.com/in/dev-pranay132807
- **Email**: pranayranjan145@gmail.com
