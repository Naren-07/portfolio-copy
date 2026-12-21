# EchoBridge Studio — Pure Golden Theme, Designer UI, Animations & Hover Effects Implementation Plan

> **Purpose:** This document contains (1) a **complete, copy-pasteable Master Prompt** you can give to any AI coding agent or senior frontend engineer, and (2) a **detailed, file-by-file Implementation Plan** to elevate the EchoBridge Studio Next.js portfolio into a cohesive, editorial-grade **Pure Imperial & Burnished Gold + Obsidian** experience—completely removing all rose-gold/pinkish-copper tones and upgrading every page with bespoke animations, scroll choreography, and tactile hover micro-interactions.

---

## Part 1: Complete Master Prompt (Copy & Paste)

```markdown
You are a Senior Principal UI/UX Designer and Creative Frontend Engineer specializing in luxury editorial web experiences (Awwwards / FWA caliber).

Overhaul and elevate the existing Next.js 15 + Tailwind CSS + TypeScript codebase for **EchoBridge Studio** (a cinematic AI content, dubbing, localization, and broadcast-certified voice production studio) into a **100% Pure Golden & Obsidian Luxury Theme**.

### 1. Strict Color Rule: ZERO Rose Gold
- **Completely remove** all rose-gold, blush, salmon, pink, and crimson-copper colors (`#E5927F`, `#F5C7B8`, `#C97360`, `#A64B5B`, `#DE8F7C`, `#FDF2EE`, `rose-*` Tailwind classes, `.rose-gradient-text`, `--grad-rose-gold`, `--glow-rose`, and rose `shadow-glow`).
- Replace them with a **Pure Golden + Obsidian** palette:
  - **80% Luminous Champagne & Satin Gold Surfaces:**
    - `--bg-0: #F7EEDF` (Imperial Champagne Canvas)
    - `--bg-1: #EFE0C4` (Burnished Champagne Surface)
    - `--bg-2: #E4CEAA` (Rich Satin Gold Surface)
    - Card Glass: `rgba(255, 251, 242, 0.86)` with `backdrop-filter: blur(18px)`
  - **Pure Metallic Gold Accents:**
    - `--gold-100: #FFFDF7` (Specular Highlight)
    - `--gold-200: #FAF0D8` (Soft Champagne)
    - `--gold-300: #F0D28C` (Radiant Sunlit Gold)
    - `--gold-400: #D4AF37` (Pure Metallic Gold)
    - `--gold-500: #B88E44` (Classic Burnished Gold)
    - `--gold-600: #8C6319` (Deep Antique Bronze-Gold)
    - `--gold-700: #5E400C` (Deep Bullion Shadow)
  - **20% Obsidian Anchors & Typography:**
    - `--obsidian-900: #0C0A08` (Deep Studio Obsidian for badges, dark anchors, and primary button text)
    - `--text-hi: #110E0B` (Razor-sharp Obsidian Ink)
    - `--text-mid: #3C3024` (Warm Espresso)
    - `--text-low: #6F5C49` (Muted Antique Bronze)

### 2. Typography & Editorial Polish
- Preserve and refine the 4-font pairing in `app/layout.tsx`:
  - `Cormorant Garamond` (`font-display`) for dramatic editorial headlines with tight tracking (`-0.02em`) and metallic gold-foil italic emphasis.
  - `Inter` (`font-sans`) for crisp, readable body copy.
  - `Great Vibes` (`font-script`) for founder/signature accents.
  - `JetBrains Mono` (`font-mono`) for studio timecodes, `REC` badges, language counts, and technical metadata.

### 3. Cinematic Animations (Framer Motion + CSS)
- Install `framer-motion` and wrap the app in `<MotionConfig reducedMotion="user">` so accessibility is respected automatically.
- Create reusable motion primitives in `components/MotionPrimitives.tsx`:
  1. **Editorial Masked Reveal (`Reveal`)**: Smooth upward fade + slight clip-path/translateY (`24px -> 0`) with luxury easing `[0.16, 1, 0.3, 1]` triggered `whileInView` (`once: true, amount: 0.2`).
  2. **Staggered Grid/List (`StaggerGroup` & `StaggerItem`)**: Staggers cards, stats, and service pillars cleanly (`staggerChildren: 0.08`).
  3. **Animated Metric Counters (`AnimatedCounter`)**: Smooth count-up animation when `studio.stats` enter the viewport.
  4. **Pure Gold Particle Field (`components/CanvasParticles.tsx`)**: Update particle colors to pure gold tones only (`#D4AF37`, `#B88E44`, `#F0D28C`, `#8C6319`, `#FFFDF7`) with gentle vertical drift and subtle mouse-repulsion/parallax.
  5. **Cinematic Marquee**: Dual-edge gradient fade masks + pause-on-hover + subtle gold dot/sparkle dividers.
  6. **Modal & Accordion Transitions**: Animate `VideoModal.tsx`, `StudioLightbox.tsx`, and `FaqAccordion.tsx` with `AnimatePresence` (backdrop blur fade + spring scale).

### 4. Designer Hover Effects & Micro-Interactions
- **Gold Foil Shimmer Primary Buttons**: Metallic gold gradient (`#F0D28C -> #D4AF37 -> #B88E44`) with an animated diagonal specular light-sweep (`::before` sheen) on hover, `scale(1.03)`, and `shadow-goldglow`.
- **Architectural Outline Secondary Buttons**: Crisp `1px` gold border that illuminates on hover with a subtle warm gold fill wash and directional icon nudge (`translate-x-0.5 -translate-y-0.5`).
- **Cursor-Tracking Gold Spotlight Cards (`GoldSpotlightCard`)**: Track pointer coordinates (`--mx`, `--my`) on hover to project a soft radial golden glow (`rgba(212, 175, 55, 0.16)`) under the cursor, paired with `-translate-y-1.5` lift and illuminated `1px` gold border.
- **Navbar Links**: Center-out expanding `1.5px` pure gold underline on hover and active route indicator.
- **Media & Portfolio Cards (`WorkFilterGrid.tsx`, `StudioGalleryClient.tsx`)**: Slow `duration-700` image zoom (`scale-105`), dark-gold vignette reveal, and spring-animated floating Play/Expand badge.
- **Interactive Maps (`GoldenIndiaMap.tsx`, `LanguageMap.tsx`)**: Pulsing gold node rings, smooth hover tooltips, and highlighted active regions.

### 5. Scope & Verification
- Audit and update **every** file in `app/` and `components/` so no rose-gold color remains anywhere.
- Preserve all existing routes, JSON content schemas (`content/*.json`), API routes (`/api/contact`, `/api/roster`), and SEO metadata/JSON-LD.
- Verify with `npm run build` and `npm run lint` with zero TypeScript or build errors.
```

---

## Part 2: Pure Golden Design System (Replacing Rose Gold)

### 2.1 Color Token Architecture (`app/globals.css` & `tailwind.config.ts`)

| Role | Token | Hex / Value | Usage |
| :--- | :--- | :--- | :--- |
| **Canvas Base (80%)** | `--bg-0` | `#F7EEDF` | Main page background (Imperial Champagne) |
| **Surface Elevated** | `--bg-1` | `#EFE0C4` | Alternating sections, subtle panels |
| **Surface Satin** | `--bg-2` | `#E4CEAA` | Marquee bands, recessed containers |
| **Hairline Border** | `--line` | `rgba(184, 142, 68, 0.28)` | Architectural `1px` dividers & card borders |
| **Border Active** | `--line-strong` | `rgba(212, 175, 55, 0.65)` | Hover/focus border illumination |
| **Specular Gold** | `--gold-100` | `#FFFDF7` | Specular sheen, card highlights |
| **Soft Champagne** | `--gold-200` | `#FAF0D8` | Light pills, subtle hover washes |
| **Radiant Gold** | `--gold-300` | `#F0D28C` | Dark-bg text, icon accents, button start |
| **Pure Metallic Gold** | `--gold-400` | `#D4AF37` | Primary metallic highlights, active rings |
| **Burnished Gold** | `--gold-500` | `#B88E44` | Classic gold borders, primary accents |
| **Antique Bronze-Gold** | `--gold-600` | `#8C6319` | Active nav links, readable gold text on light |
| **Bullion Shadow** | `--gold-700` | `#5E400C` | Deep gradient stops, high-contrast gold ink |
| **Obsidian Anchor (20%)** | `--obsidian-900` | `#0C0A08` | REC pill, genre pills, dark CTA contrast |
| **Obsidian Ink** | `--text-hi` | `#110E0B` | Primary headings & body text |
| **Warm Espresso** | `--text-mid` | `#3C3024` | Subheadings & secondary copy |
| **Muted Bronze** | `--text-low` | `#6F5C49` | Captions, mono labels, metadata |

### 2.2 Metallic Gradients & Shadows
```css
--grad-gold: linear-gradient(135deg, #6B4A0E 0%, #B88E44 35%, #D4AF37 55%, #8C6319 100%);
--grad-gold-foil: linear-gradient(135deg, #F0D28C 0%, #D4AF37 48%, #B88E44 100%);
--grad-gold-shimmer: linear-gradient(
  110deg,
  transparent 20%,
  rgba(255, 253, 247, 0.55) 50%,
  transparent 80%
);
--glow-gold: 0 0 38px rgba(212, 175, 55, 0.35);
--shadow-luxury: 0 18px 50px rgba(140, 99, 25, 0.16);
```

### 2.3 Rose-Gold Purge Checklist
Search the entire repo for and replace every occurrence of:
- `#E5927F`, `#F5C7B8`, `#C97360`, `#A64B5B`, `#DE8F7C`, `#FDF2EE`, `#B54E3C`, `#A83E55`, `#7D2838`
- `rgba(222, 143, 124, ...)` and `rgba(201, 115, 96, ...)`
- `rose-100`, `rose-300`, `rose-400`, `rose-500`, `rose-600` in `tailwind.config.ts` and all JSX/TSX files
- `.rose-gradient-text` → replace with `.gold-gradient-text` or `.gold-foil-text`
- `shadow-glow` (currently rose) → replace with `shadow-goldglow`

---

## Part 3: Designer Animations & Hover Effects Specification

### 3.1 Animation Choreography & Physics
Use **Framer Motion** (`framer-motion`) with a unified luxury motion curve:
- **Luxury Ease:** `cubic-bezier(0.16, 1, 0.3, 1)` (fast, confident departure with a long, velvety settle).
- **Spring Physics (Micro-interactions):** `{ type: "spring", stiffness: 380, damping: 28 }` for magnetic buttons, modal pop-ins, and play badges.
- **Reduced Motion:** Wrap `<main>` (or `RootLayout` client provider) in `<MotionConfig reducedMotion="user">` so users with `prefers-reduced-motion: reduce` get instant, non-dizzying transitions.

### 3.2 Signature Hover Effects (CSS + Framer Motion)

1. **Gold Foil Specular Sweep (`.btn-gold-foil`)**
   - Used on primary CTAs (`Start a Project`, `Submit Brief`, `Join Roster`).
   - Background: `linear-gradient(135deg, #F0D28C 0%, #D4AF37 50%, #B88E44 100%)` with `#0C0A08` text.
   - Hover: A `::before` pseudo-element containing `--grad-gold-shimmer` sweeps diagonally from `-120%` to `120%` in `0.7s`, paired with `transform: translateY(-2px) scale(1.02)` and `box-shadow: 0 10px 35px rgba(212, 175, 55, 0.42)`.

2. **Cursor-Tracking Gold Spotlight Card (`GoldSpotlightCard`)**
   - Used on Featured Work cards, Service Pillar cards, Studio Equipment cards, and Partner cards.
   - Tracks `onMouseMove` relative to the card's `getBoundingClientRect()`, updating `--mx` and `--my` CSS variables.
   - Projects a soft radial golden aura (`radial-gradient(360px circle at var(--mx) var(--my), rgba(212, 175, 55, 0.16), transparent 70%)`) over the glass surface, while lifting the card `-6px` and brightening the `1px` border to `rgba(212, 175, 55, 0.65)`.

3. **Architectural Center-Out Underline (`.nav-link-gold`)**
   - Used in `Navbar.tsx` and `Footer.tsx`.
   - `::after` pseudo-element with `height: 1.5px`, `background: linear-gradient(90deg, #B88E44, #D4AF37, #F0D28C)`, `transform: scaleX(0)`, `transform-origin: center`, transitioning to `scaleX(1)` on hover/active.

4. **Cinematic Poster / Studio Gallery Hover**
   - Image container has `overflow-hidden`. On card hover, `<Image>` scales smoothly to `1.06` over `700ms`.
   - A warm obsidian-to-gold gradient scrim fades in (`opacity-0 -> opacity-100`).
   - A circular gold Play / Expand emblem scales from `0.85 -> 1` with a subtle gold ring pulse.

5. **Interactive Genre & Partner Marquee**
   - Dual-edge horizontal fade mask (`mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent)`) so pills dissolve into the champagne canvas rather than clipping abruptly.
   - Pauses smoothly on hover; individual pills glow with a `#D4AF37` border on hover.

6. **Hero Ambient Golden Aura & Particle Field**
   - Replace the pink/rose radial blob in `app/page.tsx` and `.golden-ambient-aura` in `app/globals.css` with layered warm amber/champagne/gold glows (`rgba(240, 210, 140, 0.55)`, `rgba(212, 175, 55, 0.25)`).
   - Update `CanvasParticles.tsx` to render fine golden dust motes (`#D4AF37`, `#B88E44`, `#F0D28C`, `#8C6319`) with gentle upward drift and subtle shimmer.

---

## Part 4: File-by-File Implementation Plan

### Phase 1: Dependencies & Design Tokens
1. **Install `framer-motion`**:
   - Run `npm install framer-motion`.
2. **`tailwind.config.ts`**:
   - Remove the `rose` color scale and rose `glow` shadow.
   - Expand `gold` (`100`–`700`) and `obsidian` (`900`–`700`) tokens.
   - Add `goldglow: "0 0 40px rgba(212, 175, 55, 0.38)"` and `luxury: "0 18px 50px rgba(140, 99, 25, 0.16)"`.
3. **`app/globals.css`**:
   - Replace all `--rose-*`, `--grad-rose-gold`, and `--glow-rose` variables with the Pure Gold variables above.
   - Update `.golden-ambient-aura` (remove the `rgba(240, 190, 175, 0.25)` rose layer; replace with warm champagne gold).
   - Replace `.rose-gradient-text` with `.gold-foil-text` (high-contrast metallic gold gradient with subtle shimmer option).
   - Add `.btn-gold-foil`, `.nav-link-gold`, `.marquee-mask`, and `.gold-card-spotlight` utility classes.
4. **`app/layout.tsx`**:
   - Update `<body className="bg-[#F7EEDF] text-[#110E0B] antialiased selection:bg-[#D4AF37] selection:text-[#0C0A08]">`.
   - Wrap children in a client `<MotionProvider>` (`MotionConfig reducedMotion="user"`).

### Phase 2: Motion Primitives & Global Chrome
5. **`components/MotionPrimitives.tsx`** *(New)*:
   - Export `Reveal`, `StaggerGroup`, `StaggerItem`, `GoldSpotlightCard`, `AnimatedCounter`, and `MotionProvider`.
6. **`components/CanvasParticles.tsx`**:
   - Remove `#DE8F7C` and `#A64B5B` from `colors`; use `["#D4AF37", "#B88E44", "#F0D28C", "#8C6319", "#FFFDF7"]`.
7. **`components/Navbar.tsx`**:
   - Replace `#E5927F` hover border, `shadow-glow`, and rose underline gradient with `#D4AF37`, `shadow-goldglow`, and `.nav-link-gold`.
   - Animate mobile drawer with `AnimatePresence` + slide/fade.
8. **`components/Footer.tsx` & `components/WhatsAppFab.tsx`**:
   - Ensure all hover states, borders, and FAB ring pulses use pure gold (`#D4AF37` / `#B88E44`) and obsidian (`#0C0A08`).

### Phase 3: Home Page & Core Interactive Sections
9. **`app/page.tsx`**:
   - **Hero Section**: Replace rose ambient glow, rose `REC` pill border/text (`#F5C7B8`), `.rose-gradient-text`, and rose primary CTA gradient with Pure Gold Foil (`#F0D28C -> #D4AF37 -> #B88E44`), `#D4AF37` border on the obsidian `REC` badge, and `.btn-gold-foil` shimmer CTA.
   - Wrap hero headline, subheading, CTAs, and `studio.stats` in staggered `Reveal` + `AnimatedCounter`.
   - **Genre Marquee**: Apply `.marquee-mask` and update pill borders/icons from `#E5927F` to `#D4AF37` / `#F0D28C`.
   - **Featured Work, Services Preview, Studio Snapshot, Final CTA**: Wrap cards in `GoldSpotlightCard` with cinematic image zoom and pure gold hover borders.
10. **`components/PartnersSection.tsx`, `components/GoldenIndiaMap.tsx`, `components/FaqAccordion.tsx`**:
    - Audit and replace any rose-gold accents with `#D4AF37` / `#B88E44`.
    - Add smooth Framer Motion `AnimatePresence` height/opacity transitions to `FaqAccordion.tsx`.
    - Add pulsing gold node rings and hover tooltips to `GoldenIndiaMap.tsx`.

### Phase 4: Inner Pages & Modals
11. **Work & Case Studies (`app/work/page.tsx`, `app/work/[slug]/page.tsx`, `components/WorkFilterGrid.tsx`, `components/VideoModal.tsx`)**:
    - Animated filter tabs with Framer Motion `layoutId="work-filter-pill"` active indicator.
    - `GoldSpotlightCard` on each project card + `VideoModal` spring entrance/exit.
12. **Services, Languages, Studio, About (`app/services/page.tsx`, `app/languages/page.tsx`, `components/LanguageMap.tsx`, `app/studio/page.tsx`, `components/StudioGalleryClient.tsx`, `components/StudioLightbox.tsx`, `app/about/page.tsx`)**:
    - Consistent `Reveal` + `StaggerGroup` scroll choreography.
    - `StudioLightbox` smooth crossfade & scale transitions.
13. **Forms, Legal & Fallback (`app/contact/page.tsx`, `components/ProjectBriefForm.tsx`, `app/join-roster/page.tsx`, `components/RosterForm.tsx`, `app/privacy/page.tsx`, `app/terms/page.tsx`, `app/not-found.tsx`)**:
    - Gold focus rings (`focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25`) on all inputs/selects/textareas.
    - `.btn-gold-foil` on submit buttons and 404/CTA actions.

### Phase 5: Quality Gate & Verification
14. **Rose-Gold Audit**: Run a workspace-wide search for `rose-`, `#E5927F`, `#F5C7B8`, `#C97360`, `#A64B5B`, `#DE8F7C` and confirm `0` matches.
15. **Build & Lint**: Run `npm run lint` and `npm run build` to verify zero TypeScript, ESLint, or Next.js production build errors.
16. **Visual & Motion QA**: Verify desktop & mobile viewports, `prefers-reduced-motion` behavior, and smooth 60fps hover/scroll performance in the browser.
