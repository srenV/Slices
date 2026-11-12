# Slices — Pizzeria & Bar

**Authentische neapolitanische Pizza in Berlin.** Concept Page für eine moderne Pizzeria & Bar — Holzofen bei 485°C, 72h Teig, italienische Gastfreundschaft.

---

## Tech Stack

| Kategorie | Technologie |
|-----------|-------------|
| Framework | **React 19** |
| Build | **Vite 8** |
| Routing | **React Router 7** |
| Animation | **Framer Motion 12** |
| Styling | **Tailwind CSS 4** |
| Icons | **Lucide React** |
| SEO | **React Helmet Async** (Open Graph, Twitter Cards, JSON-LD) |
| Karte | **Leaflet** + **React Leaflet** |
| Linting | **ESLint 10** (flat config) |

---

## Architektur

```
src/
├── components/          # 18 wiederverwendbare UI-Bausteine
│   ├── Navbar.jsx           # Scroll-aware, Mobile-Menü mit Focus-Trap
│   ├── Footer.jsx           # 4-Spalten: Brand, Nav, Kontakt, Öffnungszeiten
│   ├── SEO.jsx              # Meta-Tags, OG, Twitter Cards, JSON-LD
│   ├── DarkModeProvider.jsx # Context + localStorage + System-Präferenz
│   ├── DarkModeToggle.jsx   # Dropdown: Hell / System / Dunkel
│   ├── Lightbox.jsx         # Vollbild-Galerie, Keyboard-Nav, Focus-Trap
│   ├── Marquee.jsx          # Infinite-Scroll-Textanimation
│   ├── ReservationForm.jsx  # Formular mit Loading/Success-State
│   ├── DrinkCard.jsx        # Getränkekarte mit Tags, Pairings, ABV
│   ├── DrinkFilter.jsx      # Sticky-Filter mit animiertem Indikator
│   ├── ReviewCard.jsx       # Bewertungskarte mit Avataren, relativen Daten
│   ├── OpenStatusBadge.jsx  # Echtzeit-Status: offen/schließend/geschlossen
│   ├── PizzaLoader.jsx      # Animierter Pizza-Ladeindikator
│   ├── LoadingSpinner.jsx   # Full-Page-Spinner für Lazy Loading
│   ├── ErrorBoundary.jsx    # Class-Component Error Boundary
│   ├── ScrollToTop.jsx      # Scrollt bei Routenwechsel nach oben
│   ├── PageTransition.jsx   # Framer Motion Seitenübergang
│   └── SoundToggle.jsx      # Ambient-Ofen-Sound (an/aus)
├── contexts/
│   └── DarkModeContext.js   # mode, setMode, dark
├── hooks/
│   ├── useDarkMode.js       # Context-Consumer
│   ├── useCountUp.js        # IntersectionObserver + Easing-Animation
│   └── useReducedMotion.js  # prefers-reduced-motion Detection
├── data/
│   ├── menu.js              # 20 Gerichte (Pizza, Pasta, Antipasti, Dolci)
│   ├── drinks.js            # Weine, Aperitivi, Bier, Analcolici, Digestivi
│   ├── gallery.js           # 12+ Galerie-Bilder mit Kategorien
│   └── reviews.js           # 11+ Gästebewertungen
├── pages/                   # 10 routbare Seiten
├── assets/                  # Bilder, Fonts
├── App.jsx                  # Router, Lazy Loading, Error Boundary
├── main.jsx                 # Entry Point
└── index.css                # Tailwind + Theme + Glass-Panels + Dark Mode
```

---

## Seiten

| Route | Seite | Highlights |
|-------|-------|------------|
| `/` | Home | Hero, Marquee, USP-Highlights, Featured Pizzas, About-Teaser |
| `/menu` | Speisekarte | Kategorie-Filter, 20 Gerichte, CTA |
| `/drinks` | La Cantina | Sticky-Filter mit Icons, Pairing-Empfehlungen |
| `/galerie` | Galerie | Masonry-Layout, Lightbox mit Keyboard-Nav |
| `/about` | Über uns | Count-Up-Animation, Story, Timeline |
| `/contact` | Kontakt | Leaflet-Karte, Öffnungsstatus, Reservierungsformular |
| `/reviews` | Gästebuch | ⌀-Rating, Filter-Tags, Masonry, „Mehr laden" |
| `/impressum` | – | Weiterleitung auf srenv.vercel.app/impressum (Demo-Projekt) |
| `/datenschutz` | – | Weiterleitung auf srenv.vercel.app/legal (Demo-Projekt) |
| `*` | 404 | „Mamma mia!" — Fallback-Seite |

---

## Features

- **Dark Mode** — Hell/System/Dunkel, localStorage-Persistenz, folgt System-Präferenz
- **Lazy Loading** — Alle Seiten per `React.lazy` + Suspense
- **Animierte Seitenübergänge** — Framer Motion `AnimatePresence`
- **SEO** — Pro Seite individuelle Meta-Tags, Open Graph, Twitter Cards, JSON-LD Structured Data (Restaurant)
- **Interaktive Karte** — Leaflet mit Custom-Marker, Link zu Google Maps
- **Echtzeit-Öffnungsstatus** — Berechnet live: offen / schließt bald / geschlossen
- **Reservierungsformular** — Mit simuliertem Submit, Loading-Animation, Success-State
- **Lightbox** — Keyboard-Navigation (← → Esc), Focus-Trap, Backdrop-Blur
- **Sound** — Ambient-Ofen-Knistern, togglebar, persistiert
- **Barrierefreiheit** — Skip-to-Content, Focus-Traps, ARIA-Labels, `prefers-reduced-motion`
- **Glass Morphism** — `.glass-panel` / `.glass-panel-strong` mit Backdrop-Blur
- **Responsive** — Mobile-First, Masonry bricht auf 1–3 Spalten um

---

## Entwicklung

```bash
npm install
npm run dev        # → localhost:5173
npm run build      # Produktion
npm run preview    # Build-Vorschau
npm run lint       # ESLint
```

---

*Made with 🍕 in Berlin*
