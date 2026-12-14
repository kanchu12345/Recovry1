# Rescue 24 Website — Complete Technical & Visual Audit Report

- **Project**: Rescue 24 Sri Lanka (24/7 Vehicle Recovery & Flatbed Car Carrier Service)
- **Live URL**: `https://kanchu12345.github.io/Recovry1/index.html`
- **Repository**: `https://github.com/kanchu12345/Recovry1`
- **Local Audited Copy**: `C:\Users\kanch\Recovry1\`
- **Audit Date**: 2026-12-14
- **Audit Mode**: Read-only (no existing files were modified or deleted)

---

## Executive Summary

| Severity | Count | Key Focus Areas |
| :--- | :---: | :--- |
| **Critical** | 3 | Broken mobile navigation on 8 of 9 pages; duplicate Firebase `initializeApp()` runtime error on all 9 pages; missing `og-default.jpg` & `about-hero.jpg` assets |
| **High** | 6 | Sticky sidebar overlaps content on mobile subpages; missing floating Call/WhatsApp buttons on 5 pages; inconsistent headers/footers; incomplete Sinhala translation coverage; `sitemap.xml`/canonical domain mismatch; unconfirmed placeholder reviews & stats live on home page |
| **Medium** | 11 | Hero title & stats strip language toggle desync; `applyLanguage()` strips `<span class="accent">`; map modal missing focus trap & GPS error handling; orphaned JS/HTML dead code; outdated copy/links; relative `og:image` URLs; hardcoded non-token hex colors |
| **Low** | 6 | Sinhala typo on guarantee FAQ; `README.md` outdated; duplicate header/footer/Firebase boilerplate across 9 files; unused legacy image assets; external Simple Icons CDN dependency |
| **Total** | **26** | |

Overall, the Rescue 24 website has a strong brand foundation (black, `#39B90A` green, white palette; `Barlow Condensed` + `Inter` + `Noto Sans Sinhala` typography; fast compressed imagery; working Leaflet quote calculator and WhatsApp flows; Firebase Live CMS). Resolving the **3 Critical** and **6 High** issues will make the site production-grade across mobile, SEO, and runtime stability.

---

## 1. Repository & Asset Inventory

### 1.1 HTML Pages (10 files)
| File | Role | Depth | CSS Loaded | JS Loaded |
| :--- | :--- | :---: | :--- | :--- |
| `index.html` | Home Page (Hero, Instant Quote, How It Works, Stats, Services, Why Us, Safe Hands, Brands, Coverage, Reviews, FAQ) | Root | `css/style.css`, Leaflet CSS (deferred) | Leaflet JS (defer), `js/main.js`, `js/firebase-cms.js`, inline Firebase Analytics |
| `how-it-works.html` | How It Works Hub | Root | `css/style.css`, `css/pages.css` | `js/main.js`, `js/firebase-cms.js`, inline Firebase Analytics |
| `how-it-works/how-recovery-works.html` | Step-by-step recovery guide | `/how-it-works/` | `../css/style.css`, `../css/pages.css` | `../js/main.js`, `../js/firebase-cms.js`, inline Firebase Analytics |
| `how-it-works/recovery-cost.html` | Cost factors & rough estimate helper | `/how-it-works/` | `../css/style.css`, `../css/pages.css` | Inline rate helper, `../js/main.js`, `../js/firebase-cms.js`, inline Firebase Analytics |
| `how-it-works/island-wide-recovery.html` | Island-wide recovery guide | `/how-it-works/` | `../css/style.css`, `../css/pages.css` | Unused inline `PROVINCES` script, `../js/main.js`, `../js/firebase-cms.js`, inline Firebase Analytics |
| `how-it-works/fixed-price-guarantee.html` | Fixed price guarantee & comparison | `/how-it-works/` | `../css/style.css`, `../css/pages.css` | `../js/main.js`, `../js/firebase-cms.js`, inline Firebase Analytics |
| `services.html` | Our Services (6 rows, coverage, process, Safe Hands, FAQ) | Root | `css/style.css`, `css/services.css` | `js/main.js`, `js/firebase-cms.js`, inline Firebase Analytics |
| `about.html` | About Us (Story video, How we work, Loyalty card, Jobs strip, Mission) | Root | `css/style.css`, `css/about.css` | Inline `ABOUT_STATS_DATA`, `js/main.js`, `js/firebase-cms.js`, inline Firebase Analytics |
| `contact.html` | Contact Us (Emergency strip, Direct contact, WhatsApp form, Map, FAQ) | Root | `css/style.css`, `css/contact.css` | Inline geolocation/form script, `js/main.js`, `js/firebase-cms.js`, inline Firebase Analytics |
| `admin.html` | Firebase Live Visual CMS Editor (`noindex, nofollow`) | Root | Inline `<style>` | Inline Firebase Auth + Firestore SDK |

### 1.2 Stylesheets (5 files)
- `css/style.css` (1,472 lines) — Global design tokens, header/footer, mobile drawer, floating buttons, all Home Page sections, FAQ accordion, marquee.
- `css/pages.css` (263 lines) — Sub-page hero, `.subpage-layout`, sticky `.side-nav`, `.sidebar-tech-img`, `.steps`, `.info-grid`, `.callout`, `.compare-table`, `.timeline`, `.next-card`.
- `css/services.css` (201 lines) — Services hero, `.srv-rows`, `.srv-cover-grid`, `.srv-process`, `.safe-split`.
- `css/about.css` (136 lines) — About hero, `.about-split`, `.work-list`, `.loyalty-mock`, `.photo-strip`, `.mission-quote`.
- `css/contact.css` (124 lines) — Contact hero, `.emergency-strip`, `.contact-split`, `.contact-form-box`, `.map-split`.

### 1.3 JavaScript (2 shared files + 13 inline scripts)
- `js/main.js` (553 lines) — Language toggle, sticky header, back-to-top, mobile drawer, smooth scroll, reveal observer, hero carousel, Leaflet map picker & quote form, seamless 3-clip video player, stats count-up, reviews slider, FAQ accordion, modal close.
- `js/firebase-cms.js` (65 lines) — Fetches Firestore `cms_pages/{pageId}` and `cms_media/{mediaId}` overrides and applies text, image, and icon/badge edits live.

### 1.4 Media & Config Files
- **Videos (Root)**: `1.mp4`, `2.mp4`, `3.mp4` (used on `index.html` & `how-it-works.html`), `about-1.mp4`, `about-2.mp4`, `about-3.mp4` (used on `about.html`).
- **Active Images (`images/`)**: `logo.jpg`, `hero-srilanka.jpg`, `hero-2-carrier.jpg`, `hero-3-tyre.jpg`, `hero-4-hybrid.jpg`, `hero-5-night.jpg`, `hero-studio-tech.jpg`, `sl-coverage-map.jpg`, `price-2-bill.jpg`, `price-3-calc.jpg`, `city-colombo.jpg`, `tech-cutout.jpg`, `safe-hands-r24-truck.png`.
- **Missing / Broken Images Referenced**: `images/og-default.jpg` (missing), `images/about-hero.jpg` (missing).
- **Likely Unused / Legacy Images in `images/`**: `safe-hands-truck.jpg` (replaced by `safe-hands-r24-truck.png`), plus any prior technician/hero variants (`hero-1.jpg`, `m1.*`, `m2.*`, etc.) not referenced in active HTML.
- **Config / Meta**: `sitemap.xml`, `README.md`, `.gitignore`.

---

## 2. Site Architecture & Page Relationships

```text
index.html (Home)
├── how-it-works.html (Hub)
│   ├── how-it-works/how-recovery-works.html  ──▶ Next: recovery-cost.html
│   ├── how-it-works/recovery-cost.html       ──▶ Next: island-wide-recovery.html
│   ├── how-it-works/island-wide-recovery.html ──▶ Next: fixed-price-guarantee.html
│   └── how-it-works/fixed-price-guarantee.html
├── services.html (Our Services)
├── about.html (About Us)
├── contact.html (Contact Us)
└── admin.html (Internal Firebase Visual CMS — unlinked from public nav)
```

---

## 3. Detailed Issues Register

### Critical Issues

#### `AUD-001` — Mobile Navigation Drawer Missing on 8 of 9 Public Pages
- **File name**: `how-it-works.html`, `how-it-works/how-recovery-works.html`, `how-it-works/recovery-cost.html`, `how-it-works/island-wide-recovery.html`, `how-it-works/fixed-price-guarantee.html`, `services.html`, `about.html`, `contact.html`
- **Description**: Every page renders the mobile hamburger button (`#hamburger-btn` with `aria-controls="mobile-drawer"`), which becomes visible at `≤ 1024px`. However, `#mobile-backdrop` and `<aside class="mobile-drawer" id="mobile-drawer">` exist **only** in `index.html`. On all other 8 pages, tapping the mobile menu button does nothing (`openDrawer()` exits early because `drawer` is `null`), leaving mobile and tablet users unable to navigate the site.
- **Severity**: **Critical**
- **Recommended solution**: Add the standardized `#mobile-backdrop` and `#mobile-drawer` markup (with correct relative paths for root vs. `/how-it-works/` depth) to all 8 pages, or inject a shared header/drawer component consistently.

#### `AUD-002` — Duplicate Firebase `initializeApp()` Throws Console Error on Every Page
- **File name**: `index.html`, `how-it-works.html`, `how-it-works/how-recovery-works.html`, `how-it-works/recovery-cost.html`, `how-it-works/island-wide-recovery.html`, `how-it-works/fixed-price-guarantee.html`, `services.html`, `about.html`, `contact.html`
- **Description**: Each public page loads `<script type="module" src="js/firebase-cms.js"></script>` (which initializes the default Firebase app) followed immediately by an inline `<script type="module">` that calls `initializeApp(firebaseConfig)` unconditionally without checking `getApps()`. This triggers a `FirebaseError: Firebase App named '[DEFAULT]' already exists` console error and can prevent Firebase Analytics from initializing.
- **Severity**: **Critical**
- **Recommended solution**: Move `getAnalytics(app)` directly into `js/firebase-cms.js` (using the single already-initialized `app` instance) and remove the duplicate inline Firebase Analytics `<script>` blocks from all 9 HTML pages.

#### `AUD-003` — Missing Referenced Image Files (`about-hero.jpg` and `og-default.jpg`)
- **File name**: `css/about.css` (line 8), and all 9 public HTML files (`og:image` / `twitter:image` meta tags)
- **Description**:
  1. `css/about.css` references `background-image: url('../images/about-hero.jpg')`, which does not exist in `images/`, causing a `404 Not Found` network error in the browser console on `about.html`.
  2. All 9 pages reference `images/og-default.jpg` (or `../images/og-default.jpg`) for Open Graph and Twitter share cards, which does not exist in `images/`. Links shared on WhatsApp, Facebook, or X will show broken or empty previews.
- **Severity**: **Critical**
- **Recommended solution**: Add a real `1200×630` `images/og-default.jpg` branded share banner and either add `images/about-hero.jpg` or point `.about-hero` to an existing compressed hero image (e.g., `../images/hero-srilanka.jpg`).

---

### High Issues

#### `AUD-004` — Inline Sticky Sidebar Overlaps Content on Mobile Subpages
- **File name**: `how-it-works/how-recovery-works.html` (line 124), `how-it-works/recovery-cost.html` (line 124), `how-it-works/island-wide-recovery.html` (line 123), `how-it-works/fixed-price-guarantee.html` (line 123)
- **Description**: Inside `.subpage-layout`, the left column wrapper has inline `style="position:sticky; top:100px;"`. Although `css/pages.css` resets `.side-nav { position: static; }` at `≤ 900px`, the parent `<div>`'s inline sticky style is never overridden, causing the entire sidebar + technician image to remain sticky on mobile and cover main content while scrolling.
- **Severity**: **High**
- **Recommended solution**: Replace the inline style with a CSS class (e.g., `.subpage-sidebar { position: sticky; top: 100px; }`) in `css/pages.css` and set `.subpage-sidebar { position: static; }` inside `@media (max-width: 900px)`. Also consider hiding or shrinking `.sidebar-tech-img` on small screens so content starts above the fold.

#### `AUD-005` — Floating WhatsApp, Call, and Back-to-Top Buttons Missing on 5 Pages
- **File name**: `how-it-works.html`, `how-it-works/how-recovery-works.html`, `how-it-works/recovery-cost.html`, `how-it-works/island-wide-recovery.html`, `how-it-works/fixed-price-guarantee.html`
- **Description**: The persistent floating action buttons (`.fab-group-right` for WhatsApp/Call and `#back-to-top`) are present on `index.html`, `services.html`, `about.html`, and `contact.html`, but completely missing from `how-it-works.html` and all 4 `/how-it-works/*` subpages.
- **Severity**: **High**
- **Recommended solution**: Include the identical floating button markup on all 5 How It Works pages so emergency callers have one-tap access everywhere.

#### `AUD-006` — `sitemap.xml`, Canonical URLs, and JSON-LD Domain Mismatch with GitHub Pages
- **File name**: `sitemap.xml`, all 9 public HTML files
- **Description**: `sitemap.xml`, `<link rel="canonical">`, `og:url`, and JSON-LD `url`/`item` fields all point to `https://breakdownservice.lk/...`, while the site is currently hosted at `https://kanchu12345.github.io/Recovry1/`. If `breakdownservice.lk` is not yet pointed to this GitHub Pages repo via DNS/CNAME, search engines will ignore or mis-index the GitHub Pages deployment.
- **Severity**: **High**
- **Recommended solution**: Confirm whether `breakdownservice.lk` will be connected via GitHub Pages custom domain (`CNAME` file). If staying on GitHub Pages for now, update `sitemap.xml`, canonicals, and OG URLs to `https://kanchu12345.github.io/Recovry1/...`.

#### `AUD-007` — Inconsistent Header, Dropdown, and Footer Markup Across Pages
- **File name**: `index.html` vs. `how-it-works.html`, `services.html`, `about.html`, `contact.html`, `how-it-works/*.html`
- **Description**:
  - `index.html` footer Quick Links links "How It Works" to `how-it-works/how-recovery-works.html`, while all other pages link to `how-it-works.html`.
  - `index.html` header includes a phone icon in `EMERGENCY CALL`, a phone icon in the top bar, and a dropdown chevron SVG on `HOW IT WORKS`; the other 8 pages omit all three icons.
  - `index.html` dropdown subtitle says `"Transparent LKR rates per km"` / `"Zero hidden roadside fees"`, while other pages say `"Rates & cost factors"` / `"No hidden fees"`.
  - `about.html` footer address says `"Werahera, Boralesgamuwa / Piliyandala, Colombo"`, while other pages omit `"Werahera,"`.
- **Severity**: **High**
- **Recommended solution**: Standardize one canonical Header + Top Bar + Footer template across all 9 pages.

#### `AUD-008` — Incomplete Sinhala (`data-si`) Coverage Across Footer, Reviews, Select Options & Error Messages
- **File name**: All 9 public HTML files, `js/main.js`, `contact.html` inline script
- **Description**:
  - Footer links and headings on `how-it-works.html`, `services.html`, `about.html`, `contact.html`, and all 4 subpages lack `data-en` / `data-si` attributes (only `index.html` has `data-si` on footer `<h4>` headings, and none of the footer `<li><a>` links translate).
  - Form `<select>` `<option>` labels, `placeholder` text, and JS validation error messages (`"Pickup location is required."`, etc.) stay in English when switched to Sinhala.
  - Customer review quotes and `.next-card` `"View page"` buttons lack `data-si`.
- **Severity**: **High**
- **Recommended solution**: Add `data-en` / `data-si` to all footer links/headings, `.next-card` buttons, and localize JS validation messages using the active `<html lang>` attribute.

#### `AUD-009` — Unconfirmed Placeholder Reviews & Stats Live on Home Page
- **File name**: `index.html` (lines 243, 251, 693–747), `js/main.js` (lines 428–433)
- **Description**: `index.html` displays 6 placeholder 5-star customer reviews (`Kasun P.`, `Dilshan S.`, etc.), `"Less than 30 min arrival in city areas*"`, and `RESCUE_STATS` (`12+`, `2,800+`, `3,700+`, `135+`), whereas `about.html` intentionally hides those exact numbers (`ABOUT_STATS_DATA.confirmed = false`) pending owner verification.
- **Severity**: **High**
- **Recommended solution**: Either confirm these figures and replace placeholder reviews with verified Google Business Profile reviews, or gate/soften unconfirmed claims consistently across both `index.html` and `about.html`.

---

### Medium Issues

#### `AUD-010` — `applyLanguage()` Destroys `<span class="accent">` Inside Headings & Desyncs Hero Title
- **File name**: `js/main.js` (lines 13–16, 173–200), `index.html` (line 224), `about.html` (line 123), `contact.html` (line 142), `how-it-works.html` & subpages
- **Description**: `applyLanguage()` runs `el.textContent = text` on every `[data-en][data-si]` element, which strips inner `<span class="accent">` markup on initial page load (because `applyLanguage(savedLang)` runs immediately on `DOMContentLoaded`). Additionally, toggling `EN | සිංහල` on `index.html` does not re-trigger `setHeroSlide(heroIdx)`, and `RESCUE_STATS` injects `.stat-label` in a second `DOMContentLoaded` listener *after* `applyLanguage()` has already run, leaving stats labels in English when `r24_lang === 'si'`.
- **Severity**: **Medium**
- **Recommended solution**: Consolidate into one `DOMContentLoaded` lifecycle, apply language *after* dynamic DOM injection, trigger `setHeroSlide(heroIdx)` on language switch, and avoid placing `data-en`/`data-si` on parent headings that contain `<span class="accent">` (or use safe `innerHTML` only for known headline templates).

#### `AUD-011` — Relative `og:image` / `twitter:image` URLs Fail Social Crawlers
- **File name**: All 9 public HTML files
- **Description**: `og:image` and `twitter:image` use relative paths (`images/og-default.jpg` and `../images/og-default.jpg`). Open Graph and Twitter/X specifications require full absolute `https://` URLs.
- **Severity**: **Medium**
- **Recommended solution**: Update all `og:image` and `twitter:image` tags to absolute HTTPS URLs once `images/og-default.jpg` is created.

#### `AUD-012` — Map Picker Modal Missing Focus Trap & Geolocation Error Feedback
- **File name**: `js/main.js` (lines 269–323), `index.html` (lines 884–896)
- **Description**:
  1. Opening `#map-modal` does not move keyboard focus into the modal or trap `Tab` focus inside it (unlike the mobile drawer).
  2. Clicking `#use-my-loc-btn` calls `navigator.geolocation.getCurrentPosition(success)` with no error callback — if the user denies location permission or is offline, nothing happens and no message is shown.
- **Severity**: **Medium**
- **Recommended solution**: Add focus management/focus trap to `#map-modal` and provide an error callback displaying an inline status message when GPS permission is denied or unavailable.

#### `AUD-013` — Orphaned / Dead Code in `index.html`, `js/main.js`, and `island-wide-recovery.html`
- **File name**: `index.html` (lines 898–907), `js/main.js` (lines 531–548), `how-it-works/island-wide-recovery.html` (lines 303–360)
- **Description**:
  - `index.html` still contains `#video-modal` and `#modal-video-player` (and `js/main.js` binds listeners to them), even though the "Watch full video" button was removed.
  - `how-it-works/island-wide-recovery.html` still executes a 57-line inline `<script>` defining `PROVINCES` and querying `#province-buttons`, `#prov-title`, `#prov-districts`, and `#all-districts-grid` — none of which exist in the DOM after the page redesign.
- **Severity**: **Medium**
- **Recommended solution**: Remove the unused `#video-modal` block, its dead references in `js/main.js`, and the orphaned `PROVINCES` inline script in `island-wide-recovery.html`.

#### `AUD-014` — Outdated CTA & Metadata Copy on `contact.html` and `island-wide-recovery.html`
- **File name**: `contact.html` (line 283), `how-it-works/island-wide-recovery.html` (lines 6, 112)
- **Description**: `contact.html` has a button labeled `"View all 25 districts"` linking to `how-it-works/island-wide-recovery.html`, and `island-wide-recovery.html` has H1 `"Recovery in all 25 districts"`, even though the district list was intentionally removed from `island-wide-recovery.html` in favor of the island-wide recovery guide.
- **Severity**: **Medium**
- **Recommended solution**: Update the `contact.html` CTA text to `"Explore island-wide recovery"` and align `island-wide-recovery.html`'s hero copy if district lists are intentionally omitted.

#### `AUD-015` — `prefers-reduced-motion` Not Respected for Stats Count-Up & Hero Autoplay
- **File name**: `js/main.js` (lines 204, 445–460), `css/style.css` (lines 584–588, 758)
- **Description**: `.scroll-indicator` bounce animation and `.live-dot` pulse are not disabled inside `@media (prefers-reduced-motion: reduce)`, and the stats count-up `requestAnimationFrame` loop in `js/main.js` runs even when reduced motion is enabled.
- **Severity**: **Medium**
- **Recommended solution**: Disable `.scroll-indicator` and `.live-dot` animations under `prefers-reduced-motion: reduce`, and immediately render final stat values without animation when `reducedMotion` is true.

#### `AUD-016` — Visual Design System Drift (Non-Token Colors & Multiple Accent Words)
- **File name**: `css/style.css` (lines 833, 1109, 1117), `css/pages.css` (lines 122, 130), `css/contact.css` (line 104), `how-it-works.html`, `how-it-works/*.html`
- **Description**:
  - Hardcoded hex colors `#d6f3c9`, `#c5ecba`, `#b91c1c`, `#050505`, `#1a1d1a` appear outside `:root` CSS variables.
  - `how-it-works.html` and `how-it-works/*.html` use `<span class="accent">` in 5–7 headings per page, conflicting with the Global Design Rule (max 1 green accent heading per page).
  - `index.html` and `how-it-works/*.html` still apply `transform: translateY(-4px)` hover-lift on `.how-step`, `.service-card`, `.why-card`, `.review-card`, `.step-card`, `.hub-card`.
- **Severity**: **Medium**
- **Recommended solution**: Define `--green-card: #d6f3c9`, `--green-card-hover: #c5ecba`, and `--error: #b91c1c` in `:root` (if keeping those shades) and trim excess `<span class="accent">` spans on the How It Works pages.

#### `AUD-017` — `admin.html` Selector Fragility & Firestore Security Rules Dependency
- **File name**: `admin.html` (lines 239–258), `js/firebase-cms.js` (line 37)
- **Description**: `admin.html` stores edits keyed by structural CSS selectors (`nth-of-type(...)`). If any HTML element is later added or reordered in a page, saved Firestore overrides for that section may target the wrong element or fail to match. Additionally, while `admin.html` requires Firebase Auth login, actual write security depends on Firestore Security Rules being configured in Firebase Console.
- **Severity**: **Medium**
- **Recommended solution**: Add stable `data-cms-id="..."` attributes to editable blocks in future iterations, and verify Firestore Security Rules allow public `read` on `cms_pages`/`cms_media` while restricting `write` strictly to the authenticated admin email (`rescue24lk@gmail.com`).

#### `AUD-018` — Missing `hreflang` Tags on 8 of 9 Public Pages
- **File name**: `how-it-works.html`, `how-it-works/*.html`, `services.html`, `about.html`, `contact.html`
- **Description**: Only `index.html` includes `<link rel="alternate" hreflang="en">` and `hreflang="si"`. Moreover, `?lang=si` in `index.html` is not parsed by `js/main.js` (which only reads `localStorage.getItem('r24_lang')`).
- **Severity**: **Medium**
- **Recommended solution**: Have `js/main.js` check `new URLSearchParams(window.location.search).get('lang')` first, and either add matching `hreflang` tags to all pages or remove the unused `?lang=si` alternate.

#### `AUD-019` — `recovery-cost.html` Rough Estimate Helper Uses `input` Event Only on `<select>`
- **File name**: `how-it-works/recovery-cost.html` (line 340)
- **Description**: `[kmEl, catEl, diffEl].forEach((el) => el && el.addEventListener('input', updateHelper));` — older Safari/mobile browsers sometimes fire `change` rather than `input` on `<select>` elements.
- **Severity**: **Medium**
- **Recommended solution**: Listen to both `input` and `change` events so the WhatsApp prefilled link always stays in sync.

#### `AUD-020` — `index.html` Hero `width`/`height` Attributes Mismatch Actual Slide 1 Dimensions & Inline Styles
- **File name**: `index.html` (lines 201–211, 597)
- **Description**: Slide 1 declares `width="1280" height="720"` while slides 2–3 declare `1600×900`, and `images/logo.jpg` in headers/footers has no explicit `width`/`height` attributes (minor CLS risk).
- **Severity**: **Medium**
- **Recommended solution**: Add accurate `width` and `height` attributes to the header/footer logo `<img>` tags across all pages.

---

### Low Issues

#### `AUD-021` — Sinhala Typo in `fixed-price-guarantee.html` FAQ
- **File name**: `how-it-works/fixed-price-guarantee.html` (line 207)
- **Description**: `data-si="ස්ථාවර මිල සහතිකය යනු කුමක්disp"` contains stray Latin characters `disp` instead of `ද?`.
- **Severity**: **Low**
- **Recommended solution**: Fix to `data-si="ස්ථාවර මිල සහතිකය යනු කුමක්ද?"`.

#### `AUD-022` — Literal `&rarr;` Entity in Sinhala Button Attributes on `how-it-works.html`
- **File name**: `how-it-works.html` (lines 171, 179, 187, 195)
- **Description**: `data-si="තව කියවන්න &rarr;"` includes an arrow character in Sinhala while the English `data-en="Read more"` omits it (also conflicting with the plain-verb button rule).
- **Severity**: **Low**
- **Recommended solution**: Change to `data-si="තව කියවන්න"`.

#### `AUD-023` — Outdated `README.md` Documentation
- **File name**: `README.md`
- **Description**: `README.md` only documents the initial `index.html` build, still lists `images/hero-1.jpg`, and omits `how-it-works.html`, the 4 subpages, `services.html`, `about.html`, `contact.html`, `admin.html`, `js/firebase-cms.js`, and the Firebase setup steps.
- **Severity**: **Low**
- **Recommended solution**: Update `README.md` to reflect the complete multi-page architecture, asset map, and Firebase CMS usage.

#### `AUD-024` — Heavy HTML Boilerplate Duplication Across All 9 Pages
- **File name**: All 9 public HTML files
- **Description**: Top bar, sticky header, dropdown menu, footer, floating buttons, and Firebase script blocks (~120+ lines each) are duplicated across 9 files. Updating a single phone number, email, or menu item requires editing 9 files manually.
- **Severity**: **Low**
- **Recommended solution**: Consider a lightweight zero-dependency JS partial loader or simple static build/sync script in a future phase (keeping GitHub Pages static compatibility).

#### `AUD-025` — Unused Legacy Image Files Increasing Repository Size
- **File name**: `images/safe-hands-truck.jpg` (and any unreferenced legacy images in `images/`)
- **Description**: `images/safe-hands-truck.jpg` is no longer referenced after switching `services.html` to `images/safe-hands-r24-truck.png`. Keeping unused media inflates clone and GitHub Pages deploy times.
- **Severity**: **Low**
- **Recommended solution**: Audit `images/` against all HTML/CSS references and archive/remove unreferenced assets once confirmed by the owner.

#### `AUD-026` — External CDN Dependency for Car Brand Logos
- **File name**: `index.html` (lines 642–669), `services.html` (lines 340–367)
- **Description**: Car brand logos load from `https://cdn.simpleicons.org/...`. Although `onerror="this.style.display='none'"` prevents broken icons, external CDN slowdowns or icon slug removals could cause logos to disappear silently.
- **Severity**: **Low**
- **Recommended solution**: Self-host the 14 small SVG brand icons in `images/brands/` for 100% offline/GitHub Pages reliability and faster paint.

---

## 4. Audit Checklist Summary (12-Point Verification)

| # | Audit Area | Status | Notes |
| :---: | :--- | :---: | :--- |
| 1 | Complete GitHub repository inspection | Pass | All 10 HTML, 5 CSS, 2 JS, config, and media references inspected |
| 2 | HTML, CSS, JS & asset inventory | Pass | Documented in Section 1 |
| 3 | Pages & relationships mapped | Pass | Documented in Section 2 |
| 4 | Navigation links & buttons | **Issues Found** | Mobile drawer missing on 8/9 pages (`AUD-001`); footer How It Works link mismatch (`AUD-007`) |
| 5 | Forms & functionality | **Minor Issues** | Quote & contact forms validate SL phones & open WhatsApp cleanly; map modal needs focus trap & GPS error state (`AUD-012`); `recovery-cost.html` needs `change` listener (`AUD-019`) |
| 6 | Duplicate code & unused files | **Issues Found** | Orphaned `PROVINCES` JS & `#video-modal` (`AUD-013`), duplicate Firebase init (`AUD-002`), unused `safe-hands-truck.jpg` (`AUD-025`), duplicated header/footer (`AUD-024`) |
| 7 | Mobile responsiveness | **Issues Found** | Mobile drawer broken on 8 pages (`AUD-001`); inline sticky sidebar overlaps content on 4 subpages (`AUD-004`) |
| 8 | Visual design inconsistencies | **Minor Issues** | Non-token hex colors, multiple accent headings on subpages (`AUD-016`), inconsistent header icons (`AUD-007`) |
| 9 | Broken images & asset paths | **Issues Found** | `images/about-hero.jpg` and `images/og-default.jpg` are missing (`AUD-003`) |
| 10 | JS & browser console errors | **Issues Found** | Duplicate `initializeApp()` throws Firebase error on every page (`AUD-002`); 404 on `about-hero.jpg` (`AUD-003`) |
| 11 | SEO & accessibility | **Issues Found** | Relative `og:image` (`AUD-011`), domain mismatch in `sitemap.xml`/canonicals (`AUD-006`), reduced-motion gaps (`AUD-015`), incomplete Sinhala (`AUD-008`) |
| 12 | GitHub Pages compatibility | **Mostly Pass** | Relative paths (`css/`, `../css/`, `js/`, `../js/`) work cleanly under `/Recovry1/` subpath; only canonical/sitemap URLs need alignment (`AUD-006`) |

---

## 5. Phased Development Plan (Next Stage)

### Phase 1 — Critical Fixes (Zero-Regression Stability)
1. **Fix Mobile Navigation (`AUD-001`)**: Add `#mobile-backdrop` and `#mobile-drawer` to all 8 missing pages with verified relative paths.
2. **Eliminate Console Errors (`AUD-002`, `AUD-003`)**: Consolidate Firebase Analytics into `js/firebase-cms.js`, remove duplicate inline `initializeApp()` scripts, add `images/og-default.jpg`, and fix `.about-hero` background image.
3. **Fix Mobile Subpage Overlap (`AUD-004`)**: Move inline sticky sidebar styles to `css/pages.css` and disable stickiness below `900px`.

### Phase 2 — Navigation, UX & Bilingual Polish
4. **Unify Header, Footer & Floating Buttons (`AUD-005`, `AUD-007`)**: Add floating Call/WhatsApp/Back-to-Top buttons to all 5 How It Works pages and standardize header icons, dropdown labels, and footer links across all 9 pages.
5. **Fix Language Switcher & Full Sinhala Coverage (`AUD-008`, `AUD-010`, `AUD-021`, `AUD-022`)**: Fix `applyLanguage()` ordering and accent preservation, localize footer links and form errors, fix the `fixed-price-guarantee.html` Sinhala typo, and support `?lang=si`.
6. **Upgrade Modals, Accessibility & Forms (`AUD-012`, `AUD-015`, `AUD-019`)**: Add focus trap and GPS error handling to the Leaflet map modal, respect `prefers-reduced-motion` on stats and scroll indicator, and bind `change` on `recovery-cost.html` selects.

### Phase 3 — SEO, Cleanup & Owner Confirmations
7. **Align SEO & Social Sharing (`AUD-006`, `AUD-011`, `AUD-018`)**: Set final production domain across `sitemap.xml`, canonicals, JSON-LD, and absolute `og:image` URLs.
8. **Clean Dead Code & Assets (`AUD-013`, `AUD-014`, `AUD-023`, `AUD-025`, `AUD-026`)**: Remove `#video-modal`, orphaned `PROVINCES` JS, update `README.md`, self-host brand SVGs, and remove confirmed unused images.
9. **Owner Content Sign-Off (`AUD-009`, `AUD-017`)**: Replace placeholder reviews on `index.html` with real Google reviews, confirm stats (`12+`, `2,800+`, `3,700+`, `135+`), confirm `[CONFIRM]` placeholders, and lock down Firebase Firestore security rules for `admin.html`.
