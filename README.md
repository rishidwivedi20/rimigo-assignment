# Rimigo — Frontend Task (Bali trip planner)

A pixel-faithful implementation of the provided Figma design, built as a clean,
JSON-driven React app. Covers both the **desktop (1440)** and **mobile (390)**
frames from the design.

## Tech

- **React 19** + **Vite**
- **Tailwind CSS v4** (design tokens mirrored 1:1 from the Figma variables)
- **lucide-react** for line icons (chevron, calendar, id-card, sliders, arrow-up-down)
- Fonts: **Red Hat Display** (titles), **Manrope** (body), **Caveat** (script kicker),
  **Quicksand** (logo wordmark)

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
npm run preview  # preview the build
```

## Project structure

```
src/
  data/content.json        # all copy + config (JSON-driven)
  index.css                # Tailwind + design tokens (@theme)
  App.jsx
  components/
    Hero.jsx               # dark hero: glow + map + nav + headline + weather
    Navbar.jsx  Logo.jsx  Button.jsx
    HeroHeadline.jsx       # flag (SVG) + script kicker + "Bali"
    InfoCard.jsx           # Ideal Duration / Visa Info
    WeatherChart.jsx  WeatherBar.jsx
    CustomiseSection.jsx   # desktop card + selectable chips
    FilterDropdown.jsx  Chip.jsx
    MobileCustomise.jsx    # mobile customise + sticky trip footer
public/assets/
  indonesia-map.svg        # provided map asset (purple stroke, transparent bg)
  customise-bg.jpg         # Bali landscape strip for the customise card
```

## Notes

- **Design tokens** (colors, type scale, spacing) are taken from the Figma
  variables, e.g. brand `#7011f6`, success `#00a878`, warning-ink `#996200`,
  error `#73101c`, page `#f5f4f7`.
- The hero **weather bars** are fully data-driven (`content.json`): each month
  carries its temperature, icon, bar height and colour level (best / good /
  warm / avoid).
- The **chips** below the customise card are interactive (click to toggle).
- The flag is rendered as an **inline SVG** (emoji flags don't render on Windows).
- Responsive: desktop layout >= 768px; the mobile frame layout below that.

## Screenshots

*(Please add your screenshots to the `screenshots/` folder so they appear here)*

### Desktop Hero
![Desktop Hero](screenshots/desktop-hero.png)

### Desktop Customise
![Desktop Customise](screenshots/desktop-customise.png)

### Mobile View
![Mobile View](screenshots/mobile-view.png)
