# Slices Pizzeria – Erweiterungs-Design-Spec

**Datum:** 2026-04-25  
**Projekt:** `/c/dev/slices` (React + Vite + Tailwind v4)  
**Ansatz:** Phasenweise, Phase 1: Kernfunktionen + Polish

---

## Ziel

Die bestehende Pizzeria-Website um drei Kernfeatures erweitern: Anfahrtsmap, Getränkekarte und Bewertungen. Dazu kommt Design-Polish (Dark Mode, Micro-Animations, Sound). Alles im bestehenden warmen, eleganten Design-System – kein 0815, sondern durchgängige Premium-Erfahrung.

---

## Design-System (bestehend)

| Token | Wert |
|---|---|
| Background | `#faf7f2` |
| Surface | `#ffffff` |
| Primary | `#e85d2a` |
| Charcoal | `#1a1208` |
| On-Surface-Variant | `#6b5a45` |
| Font Display | Playfair Display |
| Font Headline | Space Grotesk |
| Font Body | Inter |
| Container Max | 1200px |

**Utilities:** Glassmorphism (`.glass-panel`), Custom Scrollbar, Custom Animations (`float`, `spin-slow`, `shimmer`).

---

## Sektion 1: Anfahrtsmap & Kontakt-Upgrade

### Dateien
- `src/pages/Contact.jsx` (überschreiben)
- `src/components/OpenStatusBadge.jsx` (neu)
- `src/components/ReservationForm.jsx` (neu)

### Karte
- **Library:** Leaflet.js (OpenStreetMap, kein API-Key)
- **Tile-Layer:** CartoDB Voyager (hell, passt zu `#faf7f2`)
- **Custom Marker:** SVG-Pizzastück in `#e85d2a`, springt beim Laden (`bounce`)
- **Marker-Popup:** Öffnungszeiten-Status + "Jetzt reservieren"-CTA
- **Zoom-UI:** Custom `+`/`-` in Brand-Farben, kein Leaflet-Standard
- **Route-Button:** Öffnet `https://www.google.com/maps/dir/?api=1&destination=...` in neuem Tab

### Live-Status (`OpenStatusBadge`)
- Logik prüft aktuelle Uhrzeit gegen Öffnungszeiten
- 3 Zustände:
  - **Geöffnet** (grün, sanft pulsierend)
  - **Bald geschlossen** (orange, letzte 30 Min)
  - **Geschlossen – öffnet wieder XX:XX** (grau)
- Sitzt unter der Adresse in Kontakt-Info-Card

### Formular-Upgrade (`ReservationForm`)
- Floating Labels (Label schwebt bei Fokus nach oben)
- `datetime-local` nativ, aber gestyled
- Gäste-Zahl als Stepper (+ / −) statt Dropdown
- Submit: Pizza-Teig-Knet-Loader statt Standard-Spinner
- Erfolg: Animierte Checkmark + "A presto!"

### Layout
- **Desktop:** 60% Karte links / 40% Info + Formular rechts
- **Mobile:** Karte oben (50vh), Info + Formular darunter

---

## Sektion 2: Getränkekarte – "La Cantina"

### Dateien
- `src/pages/Drinks.jsx` (neu)
- `src/data/drinks.js` (neu)
- `src/components/DrinkCard.jsx` (neu)
- `src/components/DrinkFilter.jsx` (neu)

### Struktur
- **Hero:** Weinkarte/Olivenöl-Bild mit Parallax-Scroll, "La Cantina" in Playfair Display italic
- **Sticky Filter:** Horizontal scrollbare Kategorie-Leiste mit Icons
  - Vini, Aperitivi, Birra, Analcolici, Digestivi
  - Aktive Kategorie: Terracotta-Underline
- **Grid:** 2 Spalten Desktop, 1 Mobile

### DrinkCard
- Name + Preis oben
- Beschreibung + Geschmacksnoten als Tags
- "Passt zu:" mit Pizza-Namen/Icons
- Hover: `translateY(-4px)` + stärkerer Schatten

### Daten (`drinks.js`)
```
Kategorien: vini | aperitivi | birra | analcolici | digestivi
Felder pro Eintrag: id, name, description, priceGlass?, priceBottle?, category, tags[], origin?, abv?, pairings[]
```

### Animation
- Karten: `whileInView`, stagger 0.05s
- Filter-Wechsel: `AnimatePresence` (Fade + Slide)
- Hero-Bild: Parallax (langsamer Scroll)

### Navbar
- Neuer Link "La Cantina" neben "Menü"

---

## Sektion 3: Bewertungen – "Gästebuch"

### Dateien
- `src/pages/Reviews.jsx` (neu)
- `src/data/reviews.js` (neu)
- `src/components/ReviewCard.jsx` (neu)
- `src/components/ReviewMasonry.jsx` (neu)
- `src/components/FeaturedReviews.jsx` (neu, optional für Home)

### Layout
- **Hero:** "Was unsere Gäste sagen", großes Zitat-Icon transparent im Hintergrund
- **Durchschnitt:** Animierte Zahl (z.B. 4.8) + 5 Terracotta-Punkte + "127 Google-Bewertungen"
- **Masonry Grid:** 3 Spalten Desktop, 2 Tablet, 1 Mobile

### ReviewCard
- Initialen-Avatar (generiert aus Name)
- Relatives Datum ("vor 2 Tagen")
- Sterne als Terracotta-Punkte (nicht gelbe Sterne)
- Zitat in Anführungszeichen, Playfair Display italic
- Optional: "Besuchte Gerichte" als Tags
- Zufällige Rotation (-2° bis +2°) wie Post-its
- Hover: Rotation → 0°, Scale 1.02, Schatten verstärkt

### Filter
- Alle, Pizza, Service, Ambiente, Highlight

### "Mehr laden"
- Lädt 6 weitere Karten nach
- Stagger-Animation für neue Karten

### Daten (`reviews.js`)
Mockup-Daten mit: id, name, date, rating, text, tags[], highlight (bool)

### Optional: Home-Snippet
- 3 Featured Reviews als horizontaler Scroll-Carousel
- Auto-Scroll, pausiert bei Hover

---

## Sektion 4: Polish

### Dark Mode
- **Trigger:** Toggle im Footer (Sonnen-/Mond-Icon) + `prefers-color-scheme`
- **Palette:**
  - Hintergrund: `#2a1f14`
  - Surface: `#3d2e1f`
  - Text: `#faf7f2`
  - Primary: `#e85d2a` (gedämpft)
  - Akzent: `#f5d060`
- **Karte:** CartoDB Dark Matter Tiles
- **Transition:** `transition-colors duration-500` auf `<html>`
- **State:** `localStorage` + Context Provider

### Micro-Animations
- **Pizza-Teig-Loader:** CSS-Keyframes, dehnender/knetender Kreis in Terracotta
- **Button-Ripple:** Pseudo-Element `scale` + `fade` auf Klick
- **Marquee-Pause:** `hover` pausiert Scroll
- **Menü-Karten:** Hover → Bild `scale(1.05)`, Preis-Tag gleitet von rechts
- **Navbar:** Scroll → feiner Schatten + opaquerer Hintergrund

### Sound (opt-in)
- **Trigger:** Lautsprecher-Icon unten rechts
- **Sound:** Dezentes Holzofen-Knacken (Loop, 10-20% Lautstärke)
- **Technik:** Web Audio API, lazy-geladen
- **Speicher:** `localStorage` für Präferenz
- **Nie Autoplay.**

---

## Technische Anforderungen

| Feature | Library / Technik |
|---|---|
| Karte | `leaflet` + `react-leaflet` |
| Dark Mode | Tailwind `dark:` + CSS-Variablen + Context |
| Parallax | Framer Motion `useScroll` + `useTransform` |
| Sound | Web Audio API + `<audio>` |
| Form-Animation | Framer Motion `AnimatePresence` |

**Keine neuen großen Dependencies** außer Leaflet. Alles andere mit bestehendem Stack (React, Framer Motion, Tailwind, Lucide).

---

## Dateien-Übersicht (neu + geändert)

```
src/
  pages/
    Contact.jsx          (überschrieben)
    Drinks.jsx           (neu)
    Reviews.jsx          (neu)
  components/
    OpenStatusBadge.jsx  (neu)
    ReservationForm.jsx  (neu)
    DrinkCard.jsx        (neu)
    DrinkFilter.jsx      (neu)
    ReviewCard.jsx       (neu)
    ReviewMasonry.jsx    (neu)
    FeaturedReviews.jsx  (neu)
    PizzaLoader.jsx      (neu)
    DarkModeToggle.jsx   (neu)
    SoundToggle.jsx      (neu)
    RippleButton.jsx     (neu)
  data/
    drinks.js            (neu)
    reviews.js           (neu)
  hooks/
    useDarkMode.js       (neu)
  App.jsx                (Routes erweitern)
  index.css              (dark-mode Variablen)
```

---

## Offene Fragen

1. Sollen Bewertungen später an echte Google Reviews API angebunden werden?
2. Sollen Getränke-Bilder (Weinflaschen etc.) echte Fotos oder Illustrationen sein?
3. Soll das Home-Feature-Snippet (3 Reviews) jetzt schon mitgebaut werden?

---

*Spec validiert durch User-Approval aller Sektionen.*
