# car rental

A modern, scroll-driven editorial car rental frontend built for the Indian market. Designed as a portfolio project showcasing pinned scroll choreography, clean typography, light/dark theming, and interactive booking flows — running 100% client-side with zero paid APIs or backend required.

## Highlights

- **Pinned Dual-Easing Hero:** Transparent hero vehicle (**Mahindra Scorpio Classic**) overlapping giant per-letter shaded `DRIVE` display type (`Unbounded`). Scrolling down smoothly transforms the scene into Chapter `02 — Built for every road.` and reverses seamlessly on scroll up, with graceful fallbacks for portrait screens and `prefers-reduced-motion`.
- **10-Car Indian Fleet:** Hatchbacks, sedans, SUVs, MPVs, and EVs with category underline filters and ₹ INR pricing:
  - Mahindra Thar 4x4 · Tata Harrier · Hyundai Creta SX · Maruti Suzuki Swift · Honda City ZX
  - Tata Nexon EV · Maruti Suzuki Ertiga · Toyota Innova Crysta · Mahindra Scorpio Classic · Mahindra Scorpio S11
- **Interactive Booking Modal:** Switch between **Self-Drive** (with up to 3 additional drivers at `+₹300/day`) and **With Driver** (`+₹600/day`), toggle optional protection or doorstep delivery add-ons, see a live itemized ₹ estimate, and book the same car multiple times for different trips or drivers.
- **My Activity Drawer:** View and manage saved bookings and favorited vehicles stored locally in `localStorage` (supports `Escape` key closing).
- **Minimal Editorial Layout:** Fixed navbar with scroll-spy underline, left vertical metadata rail, right numbered section rail (`01`–`05`), hairline dividers, and consistent **Light / Dark Mode**.

## Tech Stack

- **Framework:** React 18 + Vite 5
- **Styling:** Tailwind CSS 3
- **Motion:** Framer Motion + Lenis Smooth Scroll
- **Typography:** Unbounded (display) + DM Sans (body)
- **Icons:** Lucide React

## Project Structure

```text
├── public/
│   └── logo.svg                 # Custom geometric brand logo & favicon
├── src/
│   ├── assets/                  # Local Indian vehicle images
│   ├── components/
│   │   ├── BookingModal/        # Self-Drive / With Driver booking flow
│   │   ├── EditorialCities/     # 5 Indian hubs & outstation routes
│   │   ├── EditorialFleet/      # Filterable 10-car hairline catalog
│   │   ├── EditorialProcess/    # 3-step booking guide
│   │   ├── Footer/              # Portfolio demo footer & wordmark
│   │   ├── Hero/                # Pinned dual-easing scroll hero
│   │   ├── Logo/                # Reusable SVG logo mark
│   │   ├── Navbar/              # Fixed minimal nav + mobile drawer
│   │   └── SavedDrawer/         # Saved bookings & favorites drawer
│   ├── data/
│   │   └── cars.js              # Fleet data, hubs, routes & INR formatter
│   ├── App.jsx                  # Theme state, Lenis, rails & modals
│   └── index.css                # Theme tokens & hero/scroll styles
├── index.html
├── package.json
└── tailwind.config.js
```

## Run Locally

```bash
npm install
npm run dev
```

Then open the local URL shown in your terminal (default: `http://localhost:5173/`).

## Build for Production

```bash
npm run build
npm run preview
```

## Note

This is a **portfolio demo project** — all vehicle data, pricing, favorites, and reservation requests run locally in your browser. No real bookings or payments are processed.
