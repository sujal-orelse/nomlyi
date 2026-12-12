# Nomlyi UI & Engineering Guide ("Alpenglow")

## 1. Visual Theme & Color Tokens (`client/src/styles/index.css`)
Concept: **one Himalayan day on the ridge**—pre-dawn indigo, sunrise coral & gold, clear daylight snow, golden hour, and predawn alpine night.

| Token | Hex | Semantic Role |
|---|---|---|
| `--predawn` | `#0B1B3F` | Dark sky sections, Night Finale, footer, primary dark ink (`--ink`) |
| `--twilight` | `#2B4A8F` | Secondary mountain surfaces, subheadings, focus outline on light |
| `--coral` | `#FF7A3D` | Primary interactive CTAs and active ridge indicators (`#1A0F08` text only) |
| `--coral-ink` | `#B5400B` | Accessible dark terracotta italic/accent text on `#F5F8FC` / `#FFFFFF` (>= 5.1:1 AA) |
| `--gold` | `#FFD7A0` | Italic display highlights & labels on `--predawn` / `--twilight` backgrounds |
| `--ember` | `#FF9A6B` | Golden-hour gradient midpoint and subtle radial accents |
| `--snow` | `#F5F8FC` | Primary daytime canvas background |
| `--paper` | `#FFFFFF` | Raised cards on snow |
| `--haze` | `#D9E3F2` | Card borders, dividers, subtle neutral fills |

### Depth & Glass
- `--shadow-sm`, `--shadow-md`, `--shadow-lg`: layered `#0B1B3F`-tinted elevation.
- `--shadow-glow`: `0 18px 50px -18px rgba(255, 122, 61, 0.55)` on Hero/Finale coral CTAs.
- `.glass-alpenglow` / `.glass-snow`: `backdrop-filter: blur(16px) saturate(140%)` with `1px` top inner highlight.
- `.surface-predawn`: `#0B1B3F` canvas overlaid with a faint 3% SVG turbulence grain (`opacity: 0.03`).

---

## 2. Self-Hosted Typography (`Instrument Serif` + `Inter Tight`)
- **Display (`Instrument Serif`)**: Only `400` normal and `400` italic are bundled (`latin-400.css`, `latin-400-italic.css`). Enforces `font-weight: 400; font-synthesis: none` and `>= 1.75rem` minimum size (`>= 2.5rem` on `h1`/`h2`). Preloaded in production HTML (`instrument-serif-latin-400-normal`).
- **UI & Body (`Inter Tight Variable`)**: Latin-only `.woff2` subset (`font-display: swap`, preloaded). Body baseline `17px` (`line-height: 1.65`, `.prose-measure` max `65ch`), navigation/buttons `15–16px` weight `600`, labels `13px` weight `600`.
- **CLS Protection**: `Instrument Serif Fallback` (`Georgia`) and `Inter Tight Fallback` (`Segoe UI`/`Arial`) metric overrides (`size-adjust`, `ascent-override`, `descent-override`).

---

## 3. Architecture, Components & Skills Applied
| Module | Role | Techniques / Skills Applied |
|---|---|---|
| `SkyArcBackdrop.tsx` | Single ScrollTrigger sky tint controller on a childless `fixed` layer | `gsap-scrolltrigger`, `gsap-performance` |
| `Hero.tsx` + `HeroMistCanvas.tsx` | Pre-dawn scrim hero, masked line reveal, lazy desktop Three.js FBM shader mist, frosted Find Panel | `masked-reveal`, `threejs-shaders`, `threejs-performance`, `mobile-native-touch`, `ask-sonner` |
| `ManifestoReveal.tsx` | Scroll-scrubbed word opacity reveal (`opacity: 0.2 -> 1`) | `scroll-scrubbed-word-reveal` |
| `Pillars.tsx` | Desktop pinned horizontal Bento scenes; mobile native snap swipe carousel | `horizontal-scroll-scenes`, `gestures`, `mobile-native` |
| `PlacesStack.tsx` | Sticky stacked location cards on desktop + ridge SVG markers | `gsap-scrolltrigger`, `spacing-system` |
| `SunsetDayScroll.tsx` | Dawn-to-night golden-hour scroll chapter progression | `cinematic-scroll-storytelling` |
| `TeamsBand.tsx`, `VoicesBand.tsx` | Seamless CSS marquee strips (hover pause, reduced-motion pause) | `marquee-loop`, `animation-performance` |
| `Footer.tsx`, `HoverParticleWrap.tsx` | Starry predawn finale, wordmark reveal, single desktop CTA ember particle canvas | `hover-particle-dissolve`, `go-to-top-button` |
| `Header.tsx`, `MegaMenu.tsx`, `PageTransition.tsx`, `CustomCursor.tsx`, `GoToTopButton.tsx`, `MobilePlanBar.tsx` | Frosted adaptive navbar, staggered mobile Sheet, interruptible `--predawn` curtain, `gsap.quickTo()` cursor, arrow-only scroll top | `interrupt-ui`, `ui-ux-pro-max`, `emil-design-eng`, `pick-ui-library`, `go-to-top-button` |
| `EnquiryForm.tsx`, `MultiStepEnquiryStepper.tsx` | Validation, accessible errors, local persistence + Sonner toasts | `ask-sonner`, `break-ui-adversarial` |

---

## 4. Assets, SEO & Production Hardening
- **Media (`client/src/assets/images/images.ts`)**: All 8 editorial photographs ship as compressed `.webp` + `800w` responsive `srcSet` variants with explicit `width`/`height` attributes and `decoding="async"` (`CREDITS.md` tracks attributions).
- **SEO (`App.tsx`, `client/public/robots.txt`, `client/public/sitemap.xml`)**: Per-route `<title>`, `<meta description>`, `<link rel="canonical">`, `og:url`, `og:image`, and `LocalBusiness` JSON-LD in `client/index.html`.
- **Recommended Deployment Headers** (configure on Express/CDN when deploying `dist/`):
  - `Cache-Control: public, max-age=31536000, immutable` for `/assets/*` and `.webp`/`.woff2`
  - `Cache-Control: no-cache` for `/index.html`
  - `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, and a strict `Content-Security-Policy` allowing `'self'` scripts/fonts/media.
