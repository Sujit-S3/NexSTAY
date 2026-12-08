/**
 * NexSTAY — Interactive Luxury Hospitality Showcase Script
 * Pure Vanilla JavaScript + Bootstrap 5 Modal & Carousel APIs
 * All booking, availability, and newsletter features are clearly marked demonstration data.
 */

(function () {
  'use strict';

  /* ========================================================================
     1. CURATED DEMONSTRATION DATA
     ======================================================================== */
  const STAYS_DATA = [
    {
      id: 'ravello-terrazza',
      name: 'Villa Ravello Terrazza',
      location: 'Amalfi Coast, Italy',
      region: 'Amalfi Coast',
      categories: ['coastal', 'villas'],
      collectionLabel: 'Coastal Cliff Villa',
      rating: 4.96,
      reviews: 128,
      price: 1450,
      maxGuests: 6,
      sizeSqm: '240 m²',
      view: 'Tyrrhenian Sea Horizon',
      checkInWindow: '15:00 — Flexible',
      image: 'assets/images/stay-ravello-suite.webp',
      alt: 'Sunlit limestone terrace and arched doorway of Villa Ravello Terrazza overlooking the Amalfi Coast sea',
      summary: 'A 17th-century limestone cliff residence featuring cantilevered plunge terraces and private Riva boat access.',
      description:
        'Perched 350 meters above the Tyrrhenian Sea amidst terraced lemon groves, Villa Ravello Terrazza pairs hand-cut travertine arches with quiet Mediterranean minimalism. Guests enjoy direct stone-stair access to a private sea cove and sunset aperitifs prepared by an in-villa sommelier.',
      amenities: [
        'Heated Cliffside Infinity Pool',
        'Private Riva Boat Transfers',
        'In-Villa Sommelier & Cellar',
        'Hand-Woven Linen Suites',
        '24/7 Estate Concierge',
        'Private Citrus Garden Dining'
      ]
    },
    {
      id: 'kallos-caldera',
      name: 'Kallos Caldera Suites',
      location: 'Santorini, Greece',
      region: 'Santorini',
      categories: ['coastal'],
      collectionLabel: 'Volcanic Caldera',
      rating: 4.92,
      reviews: 94,
      price: 1180,
      maxGuests: 4,
      sizeSqm: '165 m²',
      view: 'Aegean Caldera Panorama',
      checkInWindow: '14:30 — Sunset Welcome',
      image: 'assets/images/stay-santorini-suite.webp',
      alt: 'Sculpted whitewashed cave pool terrace of Kallos Caldera Suites overlooking Santorini at twilight',
      summary: 'Carved directly into volcanic basalt in Oia with heated indoor-outdoor cave pools and sunset dining ledges.',
      description:
        'Carved gracefully into the volcanic cliffs of Oia, Kallos Caldera Suites balances organic plaster vaults with tactile travertine decks. Every suite includes a heated mineral plunge pool oriented toward the golden Aegean horizon away from village crowds.',
      amenities: [
        'Heated Indoor-Outdoor Cave Pool',
        'Private Caldera Sunset Deck',
        'Cycladic Tasting Breakfast',
        'Private Catamaran Charters',
        'Bespoke Pillow & Linen Menu',
        'Chauffeured Port Transfers'
      ]
    },
    {
      id: 'amanokawa-pavilion',
      name: 'Amanokawa Cedar Pavilion',
      location: 'Kyoto, Japan',
      region: 'Kyoto',
      categories: ['heritage', 'wellness'],
      collectionLabel: 'Cedar Ryokan',
      rating: 4.98,
      reviews: 156,
      price: 1620,
      maxGuests: 4,
      sizeSqm: '190 m²',
      view: 'Private Moss & Maple Garden',
      checkInWindow: '15:00 — Tea Ceremony',
      image: 'assets/images/stay-kyoto-onsen.webp',
      alt: 'Serene Kyoto hinoki cedar pavilion and tranquil garden pond glowing warmly at dusk',
      summary: 'A secluded cedar-and-washi sanctuary offering private mineral hinoki onsen baths and seasonal kaiseki dining.',
      description:
        'Hidden beside ancient temple groves in northern Kyoto, Amanokawa Cedar Pavilion is crafted entirely from aged cypress without visible nails. Guests unwind in mineral-rich hinoki soaking tubs overlooking lantern-lit moss ponds before an eight-course seasonal kaiseki dinner.',
      amenities: [
        'Private Mineral Hinoki Onsen',
        'In-Pavilion Kaiseki Dining',
        'Master Tea Ceremony Rituals',
        'Heated Engawa Veranda',
        'Guided Dawn Temple Access',
        'Artisanal Tatami Living Room'
      ]
    },
    {
      id: 'soneva-azure',
      name: 'Soneva Azure Residence',
      location: 'Baa Atoll, Maldives',
      region: 'Maldives',
      categories: ['coastal', 'villas'],
      collectionLabel: 'Overwater Sanctuary',
      rating: 4.95,
      reviews: 112,
      price: 2350,
      maxGuests: 8,
      sizeSqm: '410 m²',
      view: '360° Turquoise Lagoon',
      checkInWindow: '14:00 — Seaplane Dock',
      image: 'assets/images/stay-maldives-pavilion.webp',
      alt: 'Overwater teak villas connected by a curved boardwalk over glowing turquoise Maldives lagoon waters',
      summary: 'Expansive multi-bedroom overwater estate with retractable sky roof, infinity pool, and dedicated island butler.',
      description:
        'Set within a UNESCO Biosphere Reserve, Soneva Azure Residence floats above living coral gardens on reclaimed ironwood pilings. Designed for effortless barefoot seclusion, it pairs a private infinity deck with marine-biologist guided snorkeling.',
      amenities: [
        'Private Overwater Infinity Pool',
        '24/7 Barefoot Island Butler',
        'Retractable Stargazing Roof',
        'Direct House Reef Snorkeling',
        'Private Sandbank Cinema',
        'Dedicated Yacht Mooring'
      ]
    },
    {
      id: 'chesa-aurelia',
      name: 'Chesa Aurelia Alpine',
      location: 'St. Moritz, Switzerland',
      region: 'St. Moritz',
      categories: ['wellness', 'villas'],
      collectionLabel: 'Alpine Thermal Lodge',
      rating: 4.91,
      reviews: 83,
      price: 1890,
      maxGuests: 6,
      sizeSqm: '295 m²',
      view: 'Engadin Snow Peaks',
      checkInWindow: '15:00 — Hearth Aperitif',
      image: 'assets/images/stay-alpine-lodge.webp',
      alt: 'Contemporary Swiss alpine lodge living suite with glowing stone hearth and snowy peak views',
      summary: 'Charred-oak alpine penthouse featuring a double-height stone fireplace, ski-in lounge, and thermal spa wing.',
      description:
        'Framed by floor-to-ceiling glazing overlooking the Upper Engadin valley, Chesa Aurelia blends Swiss stone masonry with cashmere-lined warmth. After skiing virgin runs, guests descend directly into the subterranean basalt thermal circuit.',
      amenities: [
        'Subterranean Thermal Spa Wing',
        'Direct Ski-in / Ski-out Valet',
        'Wood-Burning Stone Hearth',
        'Private Alpine Wine Vault',
        'Heated Outdoor Plunge Terrace',
        'Helicopter Glacier Transfers'
      ]
    },
    {
      id: 'dar-al-qamar',
      name: 'Dar Al-Qamar Riad',
      location: 'Marrakech, Morocco',
      region: 'Marrakech',
      categories: ['heritage', 'villas'],
      collectionLabel: 'Palatial Riad',
      rating: 4.89,
      reviews: 107,
      price: 980,
      maxGuests: 6,
      sizeSqm: '320 m²',
      view: 'Zellige Courtyard & Atlas Mountains',
      checkInWindow: '14:00 — Mint Tea Ritual',
      image: 'assets/images/stay-marrakech-riad.webp',
      alt: 'Restored Marrakech courtyard riad featuring turquoise carved doors, zellige tile pool, and palm trees',
      summary: 'Restored 19th-century courtyard estate centered around an emerald zellige reflecting pool and marble hammam.',
      description:
        'Behind discreet cedar doors near the Marrakech Palmeraie, Dar Al-Qamar unfolds around a fragrant courtyard of bitter-orange trees and hand-glazed emerald zellige tilework. Evenings conclude on the rooftop observatory gazing toward the High Atlas peaks.',
      amenities: [
        'Emerald Zellige Courtyard Pool',
        'Private Carrara Marble Hammam',
        'Rooftop Atlas Observatory',
        'In-Riad Moroccan Chef',
        'Agafay Desert Starlight Camp',
        'Artisanal Souk Curators'
      ]
    }
  ];

  const EXPERIENCES_DATA = {
    spa: {
      kicker: 'Restorative Rituals',
      title: 'Luxury Spa & Wellness',
      image: 'assets/images/exp-spa.webp',
      alt: 'Steaming outdoor twilight alpine thermal stone bath surrounded by snow peaks',
      filterCategory: 'wellness',
      description:
        'Rooted in mineral hydrotherapy, geothermal contrast bathing, and unhurried botanical bodywork, NexSTAY wellness sanctuaries restore nervous-system equilibrium in dramatic natural settings.',
      highlights: [
        'Subterranean basalt & travertine thermal circuits',
        'Private cedar hinoki onsen suites in Kyoto',
        'Traditional Moroccan beldi soap & rose-clay hammams',
        'Bespoke sleep & longevity consultations'
      ]
    },
    dining: {
      kicker: 'Culinary Provenance',
      title: 'Fine Dining & Cellars',
      image: 'assets/images/exp-dining.webp',
      alt: 'Candlelit fine dining table with crystal stemware and warm atmosphere',
      filterCategory: 'coastal',
      description:
        'Celebrate micro-seasonal regional harvests prepared by resident culinary directors—from cliffside Amalfi crudo tastings to multi-course Kyoto kaiseki served overlooking lantern-lit gardens.',
      highlights: [
        'Chef’s private cliffside & sandbank tasting tables',
        'Rare vintage cellar pairings curated by head sommeliers',
        'In-villa morning bakery & artisanal espresso service',
        'Foraged botanical & regional zero-proof elixirs'
      ]
    },
    villas: {
      kicker: 'Total Seclusion',
      title: 'Private Villas & Estates',
      image: 'assets/images/exp-villa.webp',
      alt: 'Minimalist travertine coastal villa pavilion and infinity pool at sunset',
      filterCategory: 'villas',
      description:
        'Designed for multi-generational retreats or uninterrupted privacy, our villa collection pairs architectural autonomy with dedicated household staff, private pools, and discreet security.',
      highlights: [
        '24/7 dedicated estate butler and private chef',
        'Heated infinity pools & private sea or slope access',
        'Custom arrival provisioning prior to check-in',
        'Private wellness rooms & stargazing terraces'
      ]
    },
    adventure: {
      kicker: 'Bespoke Expeditions',
      title: 'Adventure Experiences',
      image: 'assets/images/exp-adventure.webp',
      alt: 'Classic sailing yachts silhouetted against golden sunset ocean waters',
      filterCategory: 'all',
      description:
        'Explore coastlines, alpine glaciers, and desert dunes on your own schedule via private yachts, classic timber boats, and specialist local naturalists.',
      highlights: [
        'Sunset classic yacht & Riva boat coastal charters',
        'Marine biologist guided coral reef dives in Baa Atoll',
        'Private helicopter ski drops across the Engadin Alps',
        'Twilight astronomer-led desert dining in Marrakech'
      ]
    }
  };

  const GALLERY_ITEMS = [
    {
      src: 'assets/images/hero-resort.webp',
      alt: 'Twilight cliffside infinity pool reflecting warm recessed resort lighting over the Mediterranean Sea',
      location: 'Mediterranean Cliffside',
      title: 'Twilight Infinity Horizon',
      desc: 'Travertine stone cantilevers meet glass-calm twilight waters above the sea.'
    },
    {
      src: 'assets/images/stay-ravello-suite.webp',
      alt: 'Airy Amalfi Coast penthouse suite terrace with arched limestone doorways overlooking the sea',
      location: 'Amalfi Coast, Italy',
      title: 'Ravello Limestone Penthouse',
      desc: 'Hand-carved stone arches framing Positano cliffs and sunlit Tyrrhenian coves.'
    },
    {
      src: 'assets/images/exp-spa.webp',
      alt: 'Steaming alpine thermal stone pool overlooking snow-capped peaks at twilight',
      location: 'Engadin Valley, Switzerland',
      title: 'Basalt Thermal Sanctuary',
      desc: 'Geothermal mineral waters steaming beneath indigo alpine twilight.'
    },
    {
      src: 'assets/images/stay-maldives-pavilion.webp',
      alt: 'Teak overwater villa deck with glowing infinity plunge pool above a calm Maldives lagoon',
      location: 'Baa Atoll, Maldives',
      title: 'Lagoon Pavilion at Dusk',
      desc: 'Curved ironwood walkways linking private overwater sanctuaries at sunset.'
    },
    {
      src: 'assets/images/dest-kyoto.webp',
      alt: 'Cedar wood Kyoto ryokan pavilion reflected in a tranquil moss garden pond',
      location: 'Kyoto, Japan',
      title: 'Lantern Moss Pavilion',
      desc: 'Warm washi lantern reflections across ancient moss and maple gardens.'
    },
    {
      src: 'assets/images/stay-alpine-lodge.webp',
      alt: 'Contemporary Swiss alpine suite with stone fireplace hearth and floor-to-ceiling snowy mountain views',
      location: 'St. Moritz, Switzerland',
      title: 'Alpine Timber Hearth',
      desc: 'Charred oak warmth and stone firelight facing snow-covered peaks.'
    },
    {
      src: 'assets/images/exp-dining.webp',
      alt: 'Intimate candlelit fine dining table with crystal stemware',
      location: 'Cyclades & Mediterranean',
      title: 'Twilight Terrace Tasting',
      desc: 'Intimate candlelit gastronomy celebrating coastal provenance and rare vintages.'
    },
    {
      src: 'assets/images/dest-marrakech.webp',
      alt: 'Marrakech luxury riad courtyard with emerald zellige pool and brass lanterns',
      location: 'Marrakech, Morocco',
      title: 'Zellige Courtyard Sanctuary',
      desc: 'Hand-glazed emerald Moroccan zellige tilework framing tranquil courtyard waters.'
    }
  ];

  /* ========================================================================
     2. APPLICATION STATE & DOM REFERENCES
     ======================================================================== */
  const state = {
    theme: document.documentElement.getAttribute('data-theme') || 'light',
    category: 'all',
    destination: 'all',
    minGuests: 1,
    sortBy: 'featured',
    checkIn: '',
    checkOut: '',
    wishlist: loadSavedWishlist(),
    activeStayId: null,
    activeExperienceId: null,
    lightboxIndex: 0,
    lastFocusedBeforeLightbox: null
  };

  function loadSavedWishlist() {
    try {
      const raw = localStorage.getItem('nexstay-saved-stays');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function persistWishlist() {
    try {
      localStorage.setItem('nexstay-saved-stays', JSON.stringify(state.wishlist));
    } catch (err) {
      // Fail silently if storage is restricted
    }
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================================
     3. THEME TOGGLE WITH LOCALSTORAGE PERSISTENCE
     ======================================================================== */
  function initThemeToggle() {
    const toggleButtons = document.querySelectorAll('[data-theme-toggle]');
    applyThemeUI(state.theme);

    toggleButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', state.theme);
        document.documentElement.setAttribute('data-bs-theme', state.theme);
        try {
          localStorage.setItem('nexstay-theme', state.theme);
        } catch (err) {
          // Ignore storage errors in private contexts
        }
        applyThemeUI(state.theme);
      });
    });
  }

  function applyThemeUI(theme) {
    const isDark = theme === 'dark';
    const toggleButtons = document.querySelectorAll('[data-theme-toggle]');
    toggleButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      const icon = btn.querySelector('i');
      if (icon) {
        icon.className = isDark ? 'bi bi-sun' : 'bi bi-moon-stars';
      }
    });
  }

  /* ========================================================================
     4. HEADER SCROLL STATE, ACTIVE NAV HIGHLIGHT & PARALLAX
     ======================================================================== */
  function initNavigationAndScroll() {
    const header = document.getElementById('siteHeader');
    const backToTopBtn = document.getElementById('backToTopBtn');
    const heroImg = document.getElementById('heroParallaxImg');
    const navLinks = document.querySelectorAll('#primaryNavList .nav-link');
    const navCollapseEl = document.getElementById('primaryNavCollapse');

    let ticking = false;

    function onScrollFrame() {
      const y = window.scrollY || window.pageYOffset;

      if (header) {
        header.classList.toggle('is-scrolled', y > 36);
      }

      if (backToTopBtn) {
        backToTopBtn.classList.toggle('is-visible', y > 450);
      }

      if (heroImg && !prefersReducedMotion && window.innerWidth >= 768 && y < window.innerHeight * 1.2) {
        const offset = Math.round(y * 0.24 * 10) / 10;
        heroImg.style.transform = `translate3d(0, ${offset}px, 0) scale(1.05)`;
      }

      if (window.innerHeight + y >= document.documentElement.scrollHeight - 70) {
        navLinks.forEach((link) => {
          const isContact = link.getAttribute('data-nav-section') === 'contact';
          link.classList.toggle('active', isContact);
          if (isContact) link.setAttribute('aria-current', 'page');
          else link.removeAttribute('aria-current');
        });
      }

      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(onScrollFrame);
          ticking = true;
        }
      },
      { passive: true }
    );
    onScrollFrame();

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
      });
    }

    // Active navigation highlighting via IntersectionObserver
    const sectionIds = ['home', 'destinations', 'stays', 'experiences', 'about', 'contact'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const activeId = entry.target.id;
              navLinks.forEach((link) => {
                const isMatch = link.getAttribute('data-nav-section') === activeId;
                link.classList.toggle('active', isMatch);
                if (isMatch) {
                  link.setAttribute('aria-current', 'page');
                } else {
                  link.removeAttribute('aria-current');
                }
              });
            }
          });
        },
        {
          rootMargin: '-32% 0px -55% 0px',
          threshold: 0.05
        }
      );

      sections.forEach((sec) => observer.observe(sec));
    }

    // Close mobile collapse menu on link click
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (navCollapseEl && navCollapseEl.classList.contains('show') && window.bootstrap) {
          const bsCollapse = window.bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
          bsCollapse.hide();
        }
      });
    });
  }

  /* ========================================================================
     5. SCROLL REVEAL & ANIMATED STATISTICS COUNTERS
     ======================================================================== */
  function initScrollRevealsAndCounters() {
    const revealEls = document.querySelectorAll('[data-reveal]');
    const counterEls = document.querySelectorAll('.counter-number');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-revealed'));
      counterEls.forEach((el) => {
        el.textContent = `${el.dataset.countTo}${el.dataset.suffix || ''}`;
      });
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    counterEls.forEach((el) => counterObserver.observe(el));
  }

  function animateCounter(el) {
    const target = Number(el.dataset.countTo || 0);
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = `${current}${suffix}`;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    }

    window.requestAnimationFrame(step);
  }

  /* ========================================================================
     6. HERO SEARCH BAR — DATE & GUEST VALIDATION
     ======================================================================== */
  function formatDateISO(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function addDays(baseDate, days) {
    const copy = new Date(baseDate.getTime());
    copy.setDate(copy.getDate() + days);
    return copy;
  }

  function calculateNights(checkInStr, checkOutStr) {
    if (!checkInStr || !checkOutStr) return 0;
    const start = new Date(`${checkInStr}T00:00:00`);
    const end = new Date(`${checkOutStr}T00:00:00`);
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  }

  function initHeroSearch() {
    const form = document.getElementById('heroSearchForm');
    const destSelect = document.getElementById('searchDestination');
    const checkInInput = document.getElementById('searchCheckIn');
    const checkOutInput = document.getElementById('searchCheckOut');
    const guestsSelect = document.getElementById('searchGuests');
    const feedback = document.getElementById('searchFeedback');

    if (!form || !checkInInput || !checkOutInput) return;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayStr = formatDateISO(today);
    const tomorrowStr = formatDateISO(addDays(today, 1));
    const defaultOutStr = formatDateISO(addDays(today, 4));

    checkInInput.min = todayStr;
    checkInInput.value = tomorrowStr;
    checkOutInput.min = formatDateISO(addDays(today, 2));
    checkOutInput.value = defaultOutStr;

    state.checkIn = tomorrowStr;
    state.checkOut = defaultOutStr;

    checkInInput.addEventListener('change', () => {
      checkInInput.classList.remove('is-invalid');
      if (checkInInput.value) {
        const chosenIn = new Date(`${checkInInput.value}T00:00:00`);
        const nextDayStr = formatDateISO(addDays(chosenIn, 1));
        checkOutInput.min = nextDayStr;
        if (!checkOutInput.value || checkOutInput.value <= checkInInput.value) {
          checkOutInput.value = formatDateISO(addDays(chosenIn, 3));
        }
      }
    });

    checkOutInput.addEventListener('change', () => {
      checkOutInput.classList.remove('is-invalid');
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const destination = destSelect ? destSelect.value : 'all';
      const checkInVal = checkInInput.value;
      const checkOutVal = checkOutInput.value;
      const guestsVal = Number(guestsSelect ? guestsSelect.value : 2);

      checkInInput.classList.remove('is-invalid');
      checkOutInput.classList.remove('is-invalid');
      feedback.classList.remove('is-error', 'is-success');

      if (!checkInVal) {
        checkInInput.classList.add('is-invalid');
        setSearchMessage(feedback, 'Please select a valid check-in date.', true);
        checkInInput.focus();
        return;
      }

      if (checkInVal < todayStr) {
        checkInInput.classList.add('is-invalid');
        setSearchMessage(feedback, 'Check-in date cannot be earlier than today.', true);
        checkInInput.focus();
        return;
      }

      if (!checkOutVal || checkOutVal <= checkInVal) {
        checkOutInput.classList.add('is-invalid');
        setSearchMessage(feedback, 'Check-out date must be at least one night after check-in.', true);
        checkOutInput.focus();
        return;
      }

      if (!Number.isFinite(guestsVal) || guestsVal < 1 || guestsVal > 12) {
        setSearchMessage(feedback, 'Please select a guest count between 1 and 8+.', true);
        return;
      }

      state.destination = destination;
      state.minGuests = guestsVal;
      state.checkIn = checkInVal;
      state.checkOut = checkOutVal;
      state.category = 'all';

      const nights = calculateNights(checkInVal, checkOutVal);
      const destLabel = destination === 'all' ? 'All Iconic Destinations' : destination;
      setSearchMessage(
        feedback,
        `Showing curated demonstration stays for ${destLabel} (${nights} night${nights > 1 ? 's' : ''}, ${guestsVal} guest${guestsVal > 1 ? 's' : ''}).`,
        false
      );

      syncCategoryTabUI('all');
      renderStays();
      scrollToSection('stays');
    });
  }

  function setSearchMessage(el, text, isError) {
    if (!el) return;
    el.classList.toggle('is-error', isError);
    el.classList.toggle('is-success', !isError);
    el.innerHTML = `<i class="bi ${isError ? 'bi-exclamation-triangle' : 'bi-check2-circle'} me-1 text-gold" aria-hidden="true"></i><span>${escapeHTML(text)}</span>`;
  }

  /* ========================================================================
     7. DESTINATIONS, STAYS RENDERING, FILTERS & DETAILS MODAL
     ======================================================================== */
  function initStaysAndDestinations() {
    const destButtons = document.querySelectorAll('[data-destination-filter]');
    const categoryButtons = document.querySelectorAll('[data-category-filter]');
    const sortSelect = document.getElementById('staysSort');
    const resetBtn = document.getElementById('resetFiltersBtn');
    const emptyResetBtn = document.getElementById('emptyResetBtn');

    destButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const region = btn.getAttribute('data-destination-filter') || 'all';
        state.destination = region;
        state.category = 'all';
        state.minGuests = 1;

        const destSelect = document.getElementById('searchDestination');
        if (destSelect) destSelect.value = region;

        syncCategoryTabUI('all');
        renderStays();
        scrollToSection('stays');
      });
    });

    categoryButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-category-filter') || 'all';
        state.category = cat;
        syncCategoryTabUI(cat);
        renderStays();
      });
    });

    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        state.sortBy = sortSelect.value;
        renderStays();
      });
    }

    [resetBtn, emptyResetBtn].forEach((btn) => {
      if (btn) {
        btn.addEventListener('click', resetAllFilters);
      }
    });

    // Event delegation inside staysGrid for Details modal and Wishlist toggles
    const grid = document.getElementById('staysGrid');
    if (grid) {
      grid.addEventListener('click', (e) => {
        const wishlistBtn = e.target.closest('[data-wishlist-id]');
        if (wishlistBtn) {
          const stayId = wishlistBtn.getAttribute('data-wishlist-id');
          toggleWishlist(stayId);
          return;
        }

        const detailBtn = e.target.closest('[data-stay-modal-id]');
        if (detailBtn) {
          const stayId = detailBtn.getAttribute('data-stay-modal-id');
          openStayDetailsModal(stayId);
        }
      });
    }

    initStayModalActions();
    renderStays();
  }

  function resetAllFilters() {
    state.category = 'all';
    state.destination = 'all';
    state.minGuests = 1;
    state.sortBy = 'featured';

    const destSelect = document.getElementById('searchDestination');
    const guestsSelect = document.getElementById('searchGuests');
    const sortSelect = document.getElementById('staysSort');
    if (destSelect) destSelect.value = 'all';
    if (guestsSelect) guestsSelect.value = '2';
    if (sortSelect) sortSelect.value = 'featured';

    syncCategoryTabUI('all');
    renderStays();
  }

  function syncCategoryTabUI(activeCategory) {
    document.querySelectorAll('[data-category-filter]').forEach((tab) => {
      const isActive = tab.getAttribute('data-category-filter') === activeCategory;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });
  }

  function getFilteredStays() {
    let list = STAYS_DATA.filter((stay) => {
      const matchesCat = state.category === 'all' || stay.categories.includes(state.category);
      const matchesDest = state.destination === 'all' || stay.region === state.destination;
      const matchesGuests = stay.maxGuests >= state.minGuests;
      return matchesCat && matchesDest && matchesGuests;
    });

    if (state.sortBy === 'price-asc') {
      list = list.slice().sort((a, b) => a.price - b.price);
    } else if (state.sortBy === 'price-desc') {
      list = list.slice().sort((a, b) => b.price - a.price);
    } else if (state.sortBy === 'rating-desc') {
      list = list.slice().sort((a, b) => b.rating - a.rating);
    }

    return list;
  }

  function renderStays() {
    const grid = document.getElementById('staysGrid');
    const emptyState = document.getElementById('staysEmptyState');
    const countLabel = document.getElementById('staysResultCount');
    const banner = document.getElementById('activeFilterBanner');
    const bannerSummary = document.getElementById('activeFilterSummary');

    if (!grid) return;

    const filtered = getFilteredStays();

    if (countLabel) {
      countLabel.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'sanctuary' : 'sanctuaries'}`;
    }

    const hasCustomFilter =
      state.destination !== 'all' || state.category !== 'all' || state.minGuests > 1;

    if (banner && bannerSummary) {
      if (hasCustomFilter) {
        const parts = [];
        if (state.destination !== 'all') parts.push(`Region: ${state.destination}`);
        if (state.category !== 'all') parts.push(`Collection: ${formatCategoryName(state.category)}`);
        if (state.minGuests > 1) parts.push(`Capacity: ${state.minGuests}+ guests`);
        const nights = calculateNights(state.checkIn, state.checkOut);
        if (nights > 0 && state.minGuests > 1) {
          parts.push(`${nights} night${nights > 1 ? 's' : ''}`);
        }
        bannerSummary.textContent = parts.join(' • ');
        banner.classList.remove('d-none');
      } else {
        banner.classList.add('d-none');
      }
    }

    if (filtered.length === 0) {
      grid.innerHTML = '';
      if (emptyState) emptyState.classList.remove('d-none');
      return;
    }

    if (emptyState) emptyState.classList.add('d-none');

    grid.innerHTML = filtered
      .map((stay, idx) => {
        const isSaved = state.wishlist.includes(stay.id);
        const amenitiesMarkup = stay.amenities
          .slice(0, 3)
          .map((item) => `<span class="amenity-chip">${escapeHTML(item)}</span>`)
          .join('');

        return `
          <div class="col-12 col-md-6 col-lg-4 stay-card-animate" style="animation-delay: ${idx * 65}ms;">
            <article class="card stay-card h-100">
              <div class="stay-card-media">
                <img
                  src="${stay.image}"
                  alt="${escapeHTML(stay.alt)}"
                  loading="lazy"
                  width="1000"
                  height="625"
                >
                <span class="stay-badge-collection">${escapeHTML(stay.collectionLabel)}</span>
                <button
                  type="button"
                  class="stay-wishlist-btn ${isSaved ? 'is-saved' : ''}"
                  data-wishlist-id="${stay.id}"
                  aria-pressed="${isSaved}"
                  aria-label="${isSaved ? 'Remove' : 'Save'} ${escapeHTML(stay.name)} from saved stays"
                  title="${isSaved ? 'Saved to wishlist' : 'Save residence'}"
                >
                  <i class="bi ${isSaved ? 'bi-heart-fill' : 'bi-heart'}" aria-hidden="true"></i>
                </button>
              </div>
              <div class="stay-card-body">
                <div class="d-flex justify-content-between align-items-center gap-2 mb-1">
                  <span class="stay-location-line mb-0">
                    <i class="bi bi-geo-alt-fill" aria-hidden="true"></i>
                    <span>${escapeHTML(stay.location)}</span>
                  </span>
                  <span class="stay-rating-pill" aria-label="Rated ${stay.rating} out of 5 from ${stay.reviews} reviews">
                    <i class="bi bi-star-fill" aria-hidden="true"></i>
                    <span>${stay.rating.toFixed(2)}</span>
                  </span>
                </div>

                <h3 class="stay-title">${escapeHTML(stay.name)}</h3>
                <p class="stay-summary">${escapeHTML(stay.summary)}</p>

                <div class="stay-amenities" aria-label="Featured amenities">
                  ${amenitiesMarkup}
                </div>

                <div class="stay-card-footer">
                  <div>
                    <div class="stay-price-amount">$${stay.price.toLocaleString()}</div>
                    <div class="stay-price-unit">per night (demo rate)</div>
                  </div>
                  <button
                    type="button"
                    class="btn nexstay-btn-gold btn-sweep"
                    data-stay-modal-id="${stay.id}"
                  >
                    <span>View Details</span>
                    <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
                  </button>
                </div>
              </div>
            </article>
          </div>
        `;
      })
      .join('');
  }

  function formatCategoryName(cat) {
    const labels = {
      coastal: 'Coastal & Island',
      heritage: 'Heritage & Oasis',
      wellness: 'Wellness & Alpine',
      villas: 'Private Villas'
    };
    return labels[cat] || cat;
  }

  function toggleWishlist(stayId) {
    if (!stayId) return;
    const idx = state.wishlist.indexOf(stayId);
    if (idx >= 0) {
      state.wishlist.splice(idx, 1);
    } else {
      state.wishlist.push(stayId);
    }
    persistWishlist();
    renderStays();
    syncModalWishlistBtn();
  }

  function syncModalWishlistBtn() {
    const btn = document.getElementById('modalWishlistBtn');
    if (!btn || !state.activeStayId) return;
    const isSaved = state.wishlist.includes(state.activeStayId);
    btn.setAttribute('aria-pressed', String(isSaved));
    btn.innerHTML = `<i class="bi ${isSaved ? 'bi-heart-fill text-gold' : 'bi-heart'} me-1" aria-hidden="true"></i><span>${isSaved ? 'Saved' : 'Save'}</span>`;
  }

  function openStayDetailsModal(stayId) {
    const stay = STAYS_DATA.find((s) => s.id === stayId);
    const modalEl = document.getElementById('stayDetailsModal');
    if (!stay || !modalEl || !window.bootstrap) return;

    state.activeStayId = stay.id;

    document.getElementById('stayModalLocation').textContent = stay.location;
    document.getElementById('stayModalTitle').textContent = stay.name;

    const imgEl = document.getElementById('stayModalImage');
    imgEl.src = stay.image;
    imgEl.alt = stay.alt;

    document.getElementById('stayModalCategory').textContent = stay.collectionLabel;
    document.getElementById('stayModalRating').innerHTML = `<i class="bi bi-star-fill" aria-hidden="true"></i> <span>${stay.rating.toFixed(2)} (${stay.reviews} guest reviews)</span>`;
    document.getElementById('stayModalPrice').textContent = `$${stay.price.toLocaleString()} / night`;
    document.getElementById('stayModalDescription').textContent = stay.description;

    document.getElementById('stayModalSpecs').innerHTML = `
      <div class="col-6">
        <div class="modal-spec-box">
          <span class="modal-spec-label">Suite Footprint</span>
          <span class="modal-spec-val">${escapeHTML(stay.sizeSqm)}</span>
        </div>
      </div>
      <div class="col-6">
        <div class="modal-spec-box">
          <span class="modal-spec-label">Max Guests</span>
          <span class="modal-spec-val">Up to ${stay.maxGuests} Guests</span>
        </div>
      </div>
      <div class="col-6">
        <div class="modal-spec-box">
          <span class="modal-spec-label">Orientation</span>
          <span class="modal-spec-val">${escapeHTML(stay.view)}</span>
        </div>
      </div>
      <div class="col-6">
        <div class="modal-spec-box">
          <span class="modal-spec-label">Arrival</span>
          <span class="modal-spec-val">${escapeHTML(stay.checkInWindow)}</span>
        </div>
      </div>
    `;

    document.getElementById('stayModalAmenities').innerHTML = stay.amenities
      .map((item) => `<li><i class="bi bi-check2" aria-hidden="true"></i><span>${escapeHTML(item)}</span></li>`)
      .join('');

    const nights = calculateNights(state.checkIn, state.checkOut);
    const dateSummary = document.getElementById('stayModalDateSummary');
    if (nights > 0) {
      const estTotal = (stay.price * nights).toLocaleString();
      dateSummary.textContent = `Illustrative Showcase Estimate (${state.checkIn} to ${state.checkOut} • ${nights} night${nights > 1 ? 's' : ''}): $${estTotal} USD — Demonstration preview only; no real reservation or payment is processed.`;
    } else {
      dateSummary.textContent =
        'Illustrative demonstration preview only — no real booking, availability check, or payment is processed.';
    }

    const inquiryStatus = document.getElementById('demoInquiryStatus');
    inquiryStatus.textContent = '';
    inquiryStatus.className = 'mt-3 small';

    syncModalWishlistBtn();

    const expModalEl = document.getElementById('experienceModal');
    if (expModalEl && expModalEl.classList.contains('show')) {
      window.bootstrap.Modal.getOrCreateInstance(expModalEl).hide();
    }

    const modal = window.bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.show();
  }

  function initStayModalActions() {
    const demoInquiryBtn = document.getElementById('demoInquiryBtn');
    const modalWishlistBtn = document.getElementById('modalWishlistBtn');

    if (demoInquiryBtn) {
      demoInquiryBtn.addEventListener('click', () => {
        const stay = STAYS_DATA.find((s) => s.id === state.activeStayId);
        const statusEl = document.getElementById('demoInquiryStatus');
        if (!stay || !statusEl) return;

        statusEl.className = 'mt-3 small text-gold fw-medium';
        statusEl.innerHTML = `<i class="bi bi-check-circle-fill me-1" aria-hidden="true"></i> Simulated inquiry logged for <strong>${escapeHTML(stay.name)}</strong>. Demonstration mode only — no reservation was transmitted or billed.`;
      });
    }

    if (modalWishlistBtn) {
      modalWishlistBtn.addEventListener('click', () => {
        if (state.activeStayId) {
          toggleWishlist(state.activeStayId);
        }
      });
    }
  }

  /* ========================================================================
     8. EXPERIENCE DOSSIER MODAL
     ======================================================================== */
  function initExperiencesModal() {
    const triggers = document.querySelectorAll('[data-experience-id]');
    const modalEl = document.getElementById('experienceModal');
    const filterBtn = document.getElementById('experienceFilterStaysBtn');

    if (!modalEl) return;

    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const expId = btn.getAttribute('data-experience-id');
        const exp = EXPERIENCES_DATA[expId];
        if (!exp || !window.bootstrap) return;

        state.activeExperienceId = expId;
        document.getElementById('experienceModalKicker').textContent = exp.kicker;
        document.getElementById('experienceModalTitle').textContent = exp.title;
        const imgEl = document.getElementById('experienceModalImage');
        imgEl.src = exp.image;
        imgEl.alt = exp.alt;
        document.getElementById('experienceModalDescription').textContent = exp.description;
        document.getElementById('experienceModalHighlights').innerHTML = exp.highlights
          .map((h) => `<li><i class="bi bi-stars" aria-hidden="true"></i><span>${escapeHTML(h)}</span></li>`)
          .join('');

        const stayModalEl = document.getElementById('stayDetailsModal');
        if (stayModalEl && stayModalEl.classList.contains('show')) {
          window.bootstrap.Modal.getOrCreateInstance(stayModalEl).hide();
        }

        window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
      });
    });

    if (filterBtn) {
      filterBtn.addEventListener('click', () => {
        const exp = EXPERIENCES_DATA[state.activeExperienceId];
        if (window.bootstrap) {
          window.bootstrap.Modal.getOrCreateInstance(modalEl).hide();
        }
        if (exp) {
          state.destination = 'all';
          state.minGuests = 1;
          state.category = exp.filterCategory;
          syncCategoryTabUI(exp.filterCategory);
          renderStays();
          scrollToSection('stays');
        }
      });
    }
  }

  /* ========================================================================
     9. ACCESSIBLE IMAGE GALLERY LIGHTBOX
     ======================================================================== */
  function initGalleryLightbox() {
    const lightbox = document.getElementById('galleryLightbox');
    const tiles = document.querySelectorAll('[data-gallery-index]');
    const closeBtn = document.getElementById('lightboxCloseBtn');
    const prevBtn = document.getElementById('lightboxPrevBtn');
    const nextBtn = document.getElementById('lightboxNextBtn');
    const backdrop = lightbox ? lightbox.querySelector('[data-lightbox-close]') : null;

    if (!lightbox || !tiles.length) return;

    tiles.forEach((tile) => {
      tile.addEventListener('click', () => {
        const index = Number(tile.getAttribute('data-gallery-index') || 0);
        state.lastFocusedBeforeLightbox = tile;
        openLightbox(index);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (backdrop) backdrop.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', () => stepLightbox(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepLightbox(1));

    document.addEventListener('keydown', (e) => {
      if (lightbox.hasAttribute('hidden')) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepLightbox(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepLightbox(1);
      } else if (e.key === 'Tab') {
        trapFocusInLightbox(e, lightbox);
      }
    });

    function openLightbox(index) {
      state.lightboxIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      updateLightboxView();
      lightbox.removeAttribute('hidden');
      lightbox.setAttribute('aria-hidden', 'false');
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      lightbox.setAttribute('hidden', '');
      document.body.style.overflow = '';
      if (state.lastFocusedBeforeLightbox) {
        state.lastFocusedBeforeLightbox.focus();
      }
    }

    function stepLightbox(delta) {
      state.lightboxIndex =
        (state.lightboxIndex + delta + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      updateLightboxView();
    }

    function updateLightboxView() {
      const item = GALLERY_ITEMS[state.lightboxIndex];
      const img = document.getElementById('lightboxImage');
      const counter = document.getElementById('lightboxCounter');
      const loc = document.getElementById('lightboxLocation');
      const title = document.getElementById('lightboxTitle');
      const desc = document.getElementById('lightboxDesc');

      if (img) {
        img.src = item.src;
        img.alt = item.alt;
      }
      if (counter) {
        counter.textContent = `${String(state.lightboxIndex + 1).padStart(2, '0')} / ${String(GALLERY_ITEMS.length).padStart(2, '0')}`;
      }
      if (loc) loc.textContent = item.location;
      if (title) title.textContent = item.title;
      if (desc) desc.textContent = item.desc;
    }

    function trapFocusInLightbox(event, container) {
      const focusable = container.querySelectorAll('button:not([disabled])');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  /* ========================================================================
     10. NEWSLETTER VALIDATION (SIMULATED SUBSCRIPTION)
     ======================================================================== */
  function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    const emailInput = document.getElementById('newsletterEmail');
    const feedback = document.getElementById('newsletterFeedback');

    if (!form || !emailInput || !feedback) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    emailInput.addEventListener('input', () => {
      emailInput.classList.remove('is-invalid');
      emailInput.removeAttribute('aria-invalid');
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const rawEmail = emailInput.value.trim();

      feedback.classList.remove('is-error', 'is-success');

      if (!rawEmail) {
        emailInput.classList.add('is-invalid');
        emailInput.setAttribute('aria-invalid', 'true');
        feedback.classList.add('is-error');
        feedback.innerHTML =
          '<i class="bi bi-exclamation-circle me-1" aria-hidden="true"></i> Please enter an email address to continue.';
        emailInput.focus();
        return;
      }

      if (!emailRegex.test(rawEmail)) {
        emailInput.classList.add('is-invalid');
        emailInput.setAttribute('aria-invalid', 'true');
        feedback.classList.add('is-error');
        feedback.innerHTML =
          '<i class="bi bi-exclamation-circle me-1" aria-hidden="true"></i> Please provide a valid email format (for example, traveler@domain.com).';
        emailInput.focus();
        return;
      }

      emailInput.classList.remove('is-invalid');
      emailInput.removeAttribute('aria-invalid');
      feedback.classList.add('is-success');
      feedback.innerHTML = `<i class="bi bi-check-circle-fill me-1" aria-hidden="true"></i> Thank you! Subscription simulated for <strong>${escapeHTML(rawEmail)}</strong>. (Demonstration only — no email was transmitted or stored.)`;
      form.reset();
    });
  }

  /* ========================================================================
     11. SOCIAL DEMO FEEDBACK & HELPERS
     ======================================================================== */
  function initSocialDemoButtons() {
    const noteEl = document.getElementById('socialToastInline');
    const buttons = document.querySelectorAll('[data-social-demo]');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const channel = btn.getAttribute('data-social-demo');
        if (noteEl) {
          noteEl.textContent = `${channel} channel preview — external social links are disabled in this demonstration showcase.`;
        }
      });
    });
  }

  function scrollToSection(id) {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start'
    });
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ========================================================================
     12. BOOTSTRAP INITIALIZATION
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initNavigationAndScroll();
    initScrollRevealsAndCounters();
    initHeroSearch();
    initStaysAndDestinations();
    initExperiencesModal();
    initGalleryLightbox();
    initNewsletterForm();
    initSocialDemoButtons();
  });
})();
