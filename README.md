# STAY — NexSTAY Luxury Hotel & Resort Discovery Website

> **"Discover Extraordinary Stays."**

**NexSTAY** is a luxury architectural hotel and resort discovery showcase built for **Task 3: Advanced CSS Styling and Responsive Design**. Crafted with semantic HTML5, modern CSS3, Bootstrap 5, Vanilla JavaScript, Bootstrap Icons, and Google Fonts (*Playfair Display* & *Inter*), the application delivers an editorial hospitality experience without heavy frontend frameworks or build tooling.

> **Demonstration Notice:** All hotels, rates, availability checks, concierge inquiries, and newsletter subscriptions in this project are clearly labeled **demonstration data**. No live bookings, payments, or external data transmissions are performed.

---

## 1. Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Markup** | Semantic HTML5 | Accessible landmarks (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`), ARIA roles, skip-link, and structured modals |
| **Styling** | CSS3 (`style.css`, `animations.css`, `responsive.css`) | Design tokens, dual Light/Dark themes, glassmorphism, CSS Grid masonry, 2D/3D transforms, `@keyframes`, fluid `clamp()` typography |
| **Framework** | Bootstrap 5.3.3 (CDN) | Responsive 12-column grid, navbar collapse, modals, carousel, cards, forms, and spacing utilities |
| **Icons & Type** | Bootstrap Icons 1.11.3 & Google Fonts | Editorial serif (`Playfair Display`), geometric sans (`Inter`), crisp iconography, and bespoke SVG brand marks |
| **Interactivity** | Vanilla JavaScript (`js/main.js`) | Theme persistence, search/date validation, multi-filter & sort, modals, accessible lightbox, Intersection Observer reveals, counters |
| **Imagery** | Local Optimized WebP (`assets/images/`) | High-resolution luxury hospitality photographs compressed to WebP with explicit dimensions and lazy loading |

---

## 2. Project Structure

```text
STAY/ (NexSTAY)
├── index.html
├── css/
│   ├── style.css          # Brand palette, theme tokens, Bootstrap overrides, section styling
│   ├── animations.css     # @keyframes, scroll-triggered reveals, prefers-reduced-motion rules
│   └── responsive.css     # Mobile-first media queries (320px through 1440px+)
├── js/
│   └── main.js            # Interactive data, filtering, modals, lightbox, validation, observers
├── assets/
│   ├── images/            # 19 optimized WebP resort, suite, destination & experience photos
│   └── icons/
│       ├── favicon.svg
│       └── nexstay-mark.svg
├── tests/
│   ├── static_check.py    # Static structure and asset checks
│   └── browser_smoke.py   # Playwright browser smoke test
└── README.md
```

---

## 3. Website Sections & Features

1. **Sticky Glassmorphism Navigation Bar**: Custom `NexSTAY` emblem & wordmark, frosted `backdrop-filter` header transitioning on scroll, active section scrollspy highlighting, mobile collapsible glass menu, `Explore Now` CTA, and Light/Dark theme toggle.
2. **Full-Screen Hero Section**: Twilight resort backdrop with layered dark vignette gradient, GPU-accelerated scroll parallax (disabled under `prefers-reduced-motion`), staggered text entrance, animated scroll-down indicator, and responsive floating **Hotel Search Interface** with date and guest validation.
3. **Featured Destinations**: Six curated travel regions (*Amalfi Coast, Santorini, Kyoto, Baa Atoll, St. Moritz, Marrakech*) arranged in a responsive Bootstrap grid with hover zoom, gold inner-border reveal, and click-to-filter integration.
4. **Luxury Stays Collection**: Six flagship architectural residences displaying region, rating, nightly demonstration rate, amenities, wishlist saving (`localStorage`), category filter pills, sort options, active search banner, empty-state recovery, and **Bootstrap Hotel Details Modal**.
5. **About NexSTAY**: Asymmetrical split-screen visual collage paired with editorial storytelling and **Intersection Observer animated statistics** (`42+`, `18`, `99%`, `24/7`).
6. **Premium Experiences**: Interactive cards highlighting *Luxury Spa & Wellness*, *Fine Dining & Cellars*, *Private Villas*, and *Adventure Experiences*, each opening a curated **Experience Dossier Modal** linked to matching stays.
7. **Image Gallery & Accessible Lightbox**: Responsive **CSS Grid masonry** layout (`grid-auto-flow: dense`) paired with a keyboard-accessible lightbox (`Escape`, `ArrowLeft`, `ArrowRight`, focus trapping, and focus restoration).
8. **Testimonials Carousel**: Customized **Bootstrap 5 Carousel** with editorial pull-quotes, 5-star ratings, custom navigation controls, and gold progress indicators.
9. **Newsletter Dispatch**: Simulated email subscription with live JavaScript validation, accessible `aria-live` error/success feedback, and an explicit simulation disclosure.
10. **Obsidian Footer & Back-to-Top**: Brand lockup, navigation & region filter shortcuts, concierge contact information, social preview feedback, and a floating glassmorphic Back-to-Top control.

---

## 4. Setup & Running Locally

Because NexSTAY uses static HTML, CSS, Vanilla JavaScript, and local WebP assets, no build step is required:

1. **Direct Local Preview (Recommended via local server for optimal font/image behavior):**
   ```bash
   python3 -m http.server 8080
   ```
   On Windows, where `python3` may not be on PATH, use `python -m http.server 8080` instead. Then open `http://localhost:8080/` in your browser.
2. **VS Code Live Server:** Right-click `index.html` and select **Open with Live Server**.

No public live demo is linked from this repository yet; the site is a static showcase with demonstration data only, so any static host can serve the repository root as-is.

---

## 5. Advanced CSS Techniques Documentation

| Technique | Implementation Details |
| :--- | :--- |
| **CSS Custom Properties & Dual Themes** | `:root` defines core brand tokens (`#111111` Obsidian, `#C5A46D` Luxury Gold, `#F8F5EE` Ivory, `#A99B8B` Taupe, `#FFFFFF` White) alongside semantic variables. `[data-theme="dark"]` swaps surface, border, glass, and accessible ink tokens instantly with `localStorage` persistence and FOUC prevention. |
| **Fluid Typography (`clamp()`)** | `--fs-hero`, `--fs-h2`, `--fs-h3`, `--fs-lead`, `--fs-stat`, and `--section-py` scale fluidly across `320px` to `1440px+` without abrupt typography jumps. |
| **CSS Grid & Flexbox** | CSS Grid powers the dense masonry photo gallery (`grid-auto-flow: dense`, `grid-row: span 2`, `grid-column: span 2`) and modal amenity lists; Flexbox structures the navbar, hero search row, card footers, and lightbox controls. |
| **Glassmorphism & `backdrop-filter`** | Applied to `.nexstay-navbar`, `.hero-search-panel`, `.about-floating-badge`, `.stay-wishlist-btn`, `.gallery-lightbox`, and `.back-to-top-btn` using translucent RGBA fills + `backdrop-filter: blur(...) saturate(...)` with `-webkit-` prefixes. |
| **2D & 3D Transformations** | `.stay-card:hover` uses `perspective(1000px) translateY(-8px) rotateX(1.2deg)` on hover-capable devices; cards, gallery frames, and theme buttons use smooth scale, translate, and rotate transforms. |
| **Linear & Radial Gradients** | Multi-stop hero vignette overlays, destination readability scrims, metallic gold button fills, and radial ambient gold lighting inside `.newsletter-panel`. |
| **Pseudo-Elements & Pseudo-Classes** | `::before` and `::after` render animated nav underlines, liquid-gold button sweeps, inner editorial card frames, About architectural borders, and typographic quotation marks; `:focus-visible`, `:hover`, `[hidden]` and `aria-expanded="true"` drive interactive states. |
| **`@keyframes` & Scroll Reveals** | `css/animations.css` defines `heroFadeRise`, `scrollPulseLine`, `cardStaggerIn`, `lightboxZoomIn`, and `goldPulseHalo`. `[data-reveal]` elements transition cleanly via `IntersectionObserver`. |
| **Accessibility & Reduced Motion** | Custom `:focus-visible` double gold outlines, `.skip-link`, and `@media (prefers-reduced-motion: reduce)` neutralizing animations, parallax, and smooth scrolling. |

---

## 6. Bootstrap 5 Integration & Customization

Bootstrap 5.3.3 provides the structural layout foundation while `css/style.css` replaces default Bootstrap visual themes:

- **Grid & Containers**: `.container-xxl`, `.row`, `.col-*`, responsive gutters (`g-3`, `g-4`, `gy-5`), and display/flex utilities (`d-flex`, `justify-content-*`, `align-items-*`).
- **Navbar (`nav.nexstay-navbar`)**: Uses Bootstrap's `.navbar-expand-lg` and `.collapse.navbar-collapse`, overridden with frosted glassmorphism, animated gold underlines, and a custom 3-line SVG/CSS animated `.nexstay-toggler`.
- **Modals (`#stayDetailsModal`, `#experienceModal`)**: Uses Bootstrap's `bootstrap.Modal` JS API and `.modal-dialog-scrollable`, styled with Obsidian/Ivory theme tokens and gold borders (`data-bs-theme` dynamically synced with Light/Dark theme).
- **Carousel (`#testimonialCarousel`)**: Uses Bootstrap's `.carousel.slide`, overridden with custom circular arrow buttons (`.carousel-nav-btn`) and gold-line progress indicators (`.nexstay-carousel-indicators`).
- **Cards & Forms**: `.card.stay-card`, `.form-control`, `.form-select`, and `.btn` customized into cohesive NexSTAY architectural surfaces without generic Bootstrap blue outlines or shadows.

---

## 7. Responsive Testing Results

Audited in **Google Chrome (headless CDP)** across all 7 target viewport widths with zero console errors, zero failed network requests, and all 32 DOM `<img>` elements verified loaded (`naturalWidth > 0`):

| Breakpoint | Viewport | `scrollWidth` | Horizontal Overflow | Header Height | Hero `h1` Size | Nav Mode | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Small Mobile** | `320px × 700px` | `320px` | `0px` | `67px` | `39.2px` | Mobile Toggler | Pass |
| **Standard Mobile** | `375px × 812px` | `375px` | `0px` | `67px` | `39.2px` | Mobile Toggler | Pass |
| **Large Mobile** | `576px × 840px` | `576px` | `0px` | `67px` | `39.2px` | Mobile Toggler | Pass |
| **Tablet** | `768px × 1024px` | `768px` | `0px` | `67px` | `47.6px` | Mobile Toggler | Pass |
| **Laptop** | `992px × 800px` | `977px` *(15px scrollbar)* | `0px` | `67px` | `61.5px` | Expanded Inline | Pass |
| **Desktop** | `1200px × 900px` | `1185px` *(15px scrollbar)* | `0px` | `67px` | `74.4px` | Expanded Inline | Pass |
| **Large Desktop** | `1440px × 900px` | `1425px` *(15px scrollbar)* | `0px` | `67px` | `84.0px` | Expanded Inline | Pass |

### Interactive & Accessibility Checks Verified
- **Theme Persistence**: Light (`#F8F5EE`) ↔ Dark (`#111111`) toggle updates `data-theme`, `data-bs-theme`, and persists across full page reload via `localStorage`.
- **Hero Search & Date Validation**: Rejects check-out dates ≤ check-in (`"Check-out date must be at least one night after check-in."`), filters curated stays by region/guests, and triggers the empty-state recovery panel when no property matches.
- **Category Filters, Modals & Carousel**: Category tabs (`All Stays`, `Coastal & Island`, `Heritage & Oasis`, `Wellness & Alpine`, `Private Villas`), `#stayDetailsModal` inquiry simulation, `#experienceModal` dossier preview, and `#testimonialCarousel` slide transitions verified cleanly.
- **Gallery Lightbox & Newsletter**: Keyboard `Escape` dismissal, counter updates (`01 / 08` → `02 / 08`), newsletter regex error/simulated-success states, and Back-to-Top visibility/scroll verified.
- **Note on Manual Checks**: Live screen-reader audio output (NVDA/VoiceOver) and physical touch-device Safari testing were not executed in this automated headless Chrome environment.

---

## 8. Task 3 Requirement Completion Checklist

- [x] **Brand & Palette**: Stay / NexSTAY branding, "Discover Extraordinary Stays." tagline, `#111111`, `#C5A46D`, `#F8F5EE`, `#A99B8B`, `#FFFFFF`
- [x] **Typography**: Google Fonts *Playfair Display* & *Inter* with fluid `clamp()` scale
- [x] **All 10 Core Sections**: Glassmorphism Navbar, Hero + Search Bar, 6 Featured Destinations, 6 Luxury Stays + Filters + Modal, About Split Layout + Stats, 4 Experiences + Modal, Masonry Gallery + Accessible Lightbox, Testimonials Bootstrap Carousel, Simulated Newsletter Validation, Obsidian Footer + Back-to-Top
- [x] **Advanced CSS**: Grid, Flexbox, Custom Properties, Media Queries, Transitions, `@keyframes`, 2D/3D Transforms, Glassmorphism, `backdrop-filter`, Gradients, Pseudo-elements/classes, `clamp()`, Parallax, Scroll Reveals, Focus States, `prefers-reduced-motion`
- [x] **Bootstrap 5**: Grid, Navbar, Collapse, Carousel, Modals, Cards, Forms, Buttons, Utilities + Custom Overrides
- [x] **JavaScript**: `localStorage` theme switching, Destination & Category filtering, Sorting, Stay & Experience modals, Date & Guest validation, Newsletter validation, Intersection Observer reveals & counters, Accessible Lightbox, Back-to-Top, Active Nav highlighting
- [x] **Showcase Transparency**: All bookings, rates, availability, and newsletter subscriptions explicitly labeled as demonstration data

---
Built by Surya Sujit Sanapala. More projects on my [GitHub profile](https://github.com/Sujit-S3).

## Verified interface walkthrough

Actual screenshots from a local run of the responsive hotel-discovery coursework. Properties and prices are fictional. Category filters update the sample listings, wishlist preferences are saved locally in the browser, and the details modal presents information without making a booking. No reservation or payment is processed.

![NexSTAY home page](docs/media/start.jpg)

![Wellness category filter](docs/media/filter.jpg)

![Fictional stay details modal](docs/media/details.jpg)
