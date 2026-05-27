---
name: RedLife Landing Page
description: Mobile-first red light therapy webinar landing page with a careful, premium, conversion-focused visual system.
colors:
  red: "#bc0010"
  red-deep: "#8f000c"
  red-hot: "#ff1700"
  ink: "#151112"
  charcoal: "#2b2727"
  paper: "#fffdfc"
  bone: "#faf4ed"
  rose: "#faecea"
  line: "#ddd0c8"
  muted: "#67605f"
typography:
  display:
    fontFamily: "Figtree, Noto Sans, Arial, sans-serif"
    fontSize: "clamp(42px, 5.4vw, 78px)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "0"
  headline:
    fontFamily: "Figtree, Noto Sans, Arial, sans-serif"
    fontSize: "clamp(34px, 4.8vw, 58px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0"
  body:
    fontFamily: "Noto Sans, Arial, sans-serif"
    fontSize: "clamp(16px, 1.3vw, 18px)"
    fontWeight: 400
    lineHeight: 1.52
    letterSpacing: "0"
  label:
    fontFamily: "Noto Sans, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0"
rounded:
  md: "8px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "40px"
  xl: "80px"
components:
  button-primary:
    backgroundColor: "{colors.red}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "0 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.red-deep}"
    textColor: "{colors.paper}"
  card-surface:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "24px"
  input-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 13px"
    height: "50px"
---

# Design System: RedLife Landing Page

## 1. Overview

**Creative North Star: "The Red Light Treatment Room"**

The interface should feel like a focused wellness room built around one clear action: register for the training. It should use warm darkness, red light, real product imagery, and crisp editorial hierarchy without slipping into sterile healthcare design or loud supplement-funnel tropes.

The system is a brand surface, not an app shell. Sections should feel deliberate and premium, with enough structure for scanning and enough atmosphere to make the product memorable. The page must stay fast, mobile-first, and conversion-oriented.

**Key Characteristics:**

- Dark, warm hero atmosphere anchored by real imagery.
- Red as a committed signal, used for urgency, light, and action.
- Tinted neutrals instead of pure black or pure white.
- Tight conversion components: fixed header CTA, simple forms, clear buttons.
- Section rhythm that alternates image-led proof, dark education, list scanning, authority, bonuses, and final action.

## 2. Colors

The palette is warm, high-contrast, and red-led. Red should feel like emitted light, not a generic alert color.

### Primary

- **Therapy Red** (`#bc0010`): primary CTA, logo placeholder ring, key action color, and conversion anchor.
- **Deep Treatment Red** (`#8f000c`): hover state and deeper action feedback.
- **Hot Lamp Red** (`#ff1700`): small accent energy, especially where a red-light glow is appropriate.

### Neutral

- **Warm Ink** (`#151112`): primary dark surface and main text in light sections.
- **Soft Charcoal** (`#2b2727`): secondary dark section surface.
- **Warm Paper** (`#fffdfc`): main light surface and button text on dark/red.
- **Bone Surface** (`#faf4ed`): softer section background when the page needs warmth without red.
- **Pale Rose Surface** (`#faecea`): bonus or supporting section background tied to the red system.
- **Warm Line** (`#ddd0c8`): dividers and low-contrast borders.
- **Muted Warm Gray** (`#67605f`): secondary body text and support labels.

### Named Rules

**The Red Is Functional Rule.** Red is for action, emitted light, or brand signal. Do not sprinkle it as random decoration.

**The Tinted Neutral Rule.** Never use pure `#000` or `#fff`. All darks and lights should stay slightly warm.

## 3. Typography

**Display Font:** Figtree, with Noto Sans and Arial fallback  
**Body Font:** Noto Sans, with Arial fallback  
**Label Font:** Noto Sans, with Arial fallback

**Character:** The typography is direct and high-contrast. Figtree carries large, bold section statements; Noto Sans keeps forms and body copy calm, readable, and practical.

### Hierarchy

- **Display** (800, `clamp(42px, 5.4vw, 78px)`, `0.98`): hero headline only. Keep line lengths controlled and avoid oversized blocks that become hard to read.
- **Headline** (800, `clamp(34px, 4.8vw, 58px)`, `1`): major section headings.
- **Title** (800, `30px`, `1.08`): host names, card leads, compact emphasized titles.
- **Body** (400-500, `clamp(16px, 1.3vw, 18px)`, `1.52`): explanatory copy. Cap readable line length around 65-75ch.
- **Label** (800, `12px`, `1.2`): form labels, eyebrows, role labels, and compact UI text.

### Named Rules

**The Readable Funnel Rule.** Conversion copy must be easy to scan before it is dramatic. If a headline becomes a wall, reduce scale or split the layout, not the approved copy.

## 4. Elevation

The system uses a hybrid of tonal layering and soft shadows. Shadows should feel like real depth around panels and imagery, not glossy UI chrome.

### Shadow Vocabulary

- **CTA Lift** (`0 15px 32px rgba(188, 0, 16, 0.22)`): primary buttons at rest.
- **CTA Hover Lift** (`0 18px 38px rgba(188, 0, 16, 0.3)`): primary button hover.
- **Image Depth** (`0 30px 84px rgba(7, 8, 9, 0.13)`): large light-section imagery.
- **Dark Product Depth** (`0 24px 76px rgba(0, 0, 0, 0.36)`): product imagery inside dark sections.
- **Form Lift** (`0 30px 78px rgba(7, 8, 9, 0.18)`): form panels and conversion blocks.

### Named Rules

**The Surface First Rule.** Use background tone first and shadow second. If every element floats, the page starts to look like a template.

## 5. Components

### Buttons

- **Shape:** gently squared corners (8px).
- **Primary:** Therapy Red background, Warm Paper text, 48px minimum height, heavy label weight.
- **Hover / Focus:** deepen to Deep Treatment Red, increase red shadow slightly, keep a visible focus ring.
- **Final CTA Variant:** use Warm Ink on Warm Paper inside the red final section to keep hierarchy clear.

### Cards / Containers

- **Corner Style:** consistent 8px radius.
- **Background:** Warm Paper for light cards, Warm Ink or Soft Charcoal for dark surfaces.
- **Shadow Strategy:** use Form Lift or subtle tonal separation depending on section density.
- **Border:** low-contrast warm borders only; never a thick colored side stripe.
- **Internal Padding:** 18-26px for compact cards, 24-42px for larger hero or form panels.

### Inputs / Fields

- **Style:** Warm Paper field, 1px Warm Line border, 8px radius, 50px height.
- **Focus:** red border plus soft red focus outline.
- **Labels:** visible, compact, and heavy. Never rely on placeholder-only labels.

### Navigation

- **Style:** fixed dark header with minimal brand placeholder and one CTA.
- **Behavior:** keep the header light enough to stay out of the content but present enough to support conversion.
- **Mobile:** compact CTA label and 60px minimum header height.

### Lesson Cards

- **Style:** use cards only when the section benefits from scannable, repeated learning outcomes.
- **Structure:** number or small visual marker, original learning text, warm border, no invented descriptions.
- **Responsive:** auto-fit grid with stable card padding and readable line lengths.

## 6. Do's and Don'ts

### Do:

- **Do** preserve approved copy exactly unless the user explicitly requests copy changes.
- **Do** use real images from `assets/images` as proof and atmosphere.
- **Do** keep CTA and form paths visible and simple on mobile.
- **Do** use red for action and red-light atmosphere, not generic decoration.
- **Do** keep cards crisp, shallow, and useful when a list needs scannability.
- **Do** maintain WCAG AA contrast and visible focus states.

### Don't:

- **Don't** add new medical claims, treatment claims, guarantees, testimonials, stats, or bonuses.
- **Don't** make the site look like a generic AI landing page with huge unreadable headlines and filler cards.
- **Don't** use pure black, pure white, glassmorphism, gradient text, or decorative side-stripe borders.
- **Don't** replace imagery with abstract CSS shapes when real product or lifestyle images are available.
- **Don't** add heavy animation or interactions that slow down ad traffic conversion.
- **Don't** use blue/teal sterile healthcare cues that fight the red light therapy brand.
