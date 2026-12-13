# Rescue 24 — Home Page (Static HTML + CSS + Vanilla JS)

## Files
- `index.html` — Complete Rescue 24 home page (Top Bar, Sticky Header, Mobile Drawer, Hero Carousel, Instant Quote Card, How It Works + Video, Stats Strip, Our Services, Why Choose Us, Safe Hands, Vehicles We Cover, Sri Lanka Coverage, Customer Reviews, FAQ + JSON-LD, Guarantee Strip, Final CTA, Footer, Map & Video Modals).
- `css/style.css` — Design system (`#0B0B0B` black, `#39B90A` / `#2C9208` / `#EAF8E3` green, `#FFFFFF` white), responsive layout, and animations.
- `js/main.js` — Language switcher (`EN | සිංහල`), mobile drawer focus trap, hero & review carousels, Leaflet map picker + Haversine distance, WhatsApp quote builder, looping video player, stats count-up, and FAQ accordion.

## How to Replace Images
- Place your images in `images/` keeping the same filenames (or update the `src` in `index.html`):
  - `images/logo.jpg` — Brand logo
  - `images/og-default.jpg` — Open Graph / Twitter share image (`1200x630`)
  - `images/hero-1.jpg`, `images/hero-2-carrier.jpg`, `images/hero-3-tyre.jpg`, `images/hero-4-hybrid.jpg`, `images/hero-5-night.jpg`, `images/hero-srilanka.jpg`, `images/hero-studio-tech.jpg`

## Where to Edit Phone Number & Stats
- **Phone / WhatsApp**: Search & replace `94773337916` / `+94 77 333 7916` in `index.html` and `js/main.js`.
- **Stats Strip Numbers**: Edit the `RESCUE_STATS` array in `js/main.js` (one place).
