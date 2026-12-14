---
name: "Martabak Manis — Warm Artisanal Storefront"
description: "A warm, appetizing, and approachable Indonesian culinary storefront design system pairing cream surfaces with dark chocolate brown and caramel orange accents."
---

## Overview

This design system powers the **Martabak Manis** online ordering storefront for customers in Kecamatan Sekaran, Kabupaten Lamongan, East Java. The visual language balances **warm artisanal craft** with **clean modern e-commerce clarity**: generous cream whitespace, rich chocolate-brown typography, and appetizing caramel-orange calls to action that spotlight natural food photography without artificial gradients or visual clutter.

The experience is welcoming, fast to scan on mobile phones, and frictionless—customers browse flavors, add to their cart, and order directly without account barriers.

## Colors

The palette is anchored in three brand colors: a warm **Cream** canvas (`#F6EBDD`) that feels like parchment and melted butter, **Dark Chocolate** (`#57351F`) for primary brand authority and crisp readable text, and **Caramel Orange** (`#D99048`) for appetizing buttons and highlights. Companion surface tiers use warm neutral whites and soft sand tones from the tonal spread to separate cards and sections cleanly without heavy drop shadows.

```yaml
colors:
  primary: "#57351F"
  on-primary: "#FFFFFF"
  primary-container: "#FFDBC8"
  on-primary-container: "#2F1403"
  caramel-orange: "#D99048"
  on-caramel-orange: "#2D1600"
  secondary: "#8B5009"
  on-secondary: "#FFFFFF"
  secondary-container: "#FFDCC0"
  on-secondary-container: "#2D1600"
  surface: "#F6EBDD"
  on-surface: "#201B13"
  surface-container-low: "#FAEFE1"
  surface-container: "#FFFBFF"
  surface-container-high: "#ECE1D3"
  on-surface-variant: "#4C463C"
  outline: "#7E766B"
  outline-variant: "#CFC5B8"
  success: "#254D52"
  on-success: "#FFFFFF"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

-   **Contrast rule:** All text on `#F6EBDD` cream or `#FFFBFF` cards uses `#201B13` (`on-surface`), `#57351F` (`primary`), or `#4C463C` (`on-surface-variant`). Text and icons placed on `#D99048` (`caramel-orange`) use `#2D1600` (`on-caramel-orange`) to guarantee WCAG AA legibility.
-   **No flashy gradients:** Use solid color fills and clean tonal steps (`surface` -> `surface-container-low` -> `surface-container`).

## Typography

We pair **Alike** for display and section headlines—bringing a warm, handcrafted culinary editorial voice—with **Lato** for body copy, prices, and UI controls for high legibility on mobile screens. **Source Code Pro** is reserved for tabular order references or codes if needed.

```yaml
typography:
  display-lg:
    fontFamily: "Alike"
    fontSize: 44px
    fontWeight: 400
    lineHeight: 52px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Alike"
    fontSize: 30px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Alike"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Alike"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Lato"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Lato"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.15px
  body-sm:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.15px
  label-lg:
    fontFamily: "Lato"
    fontSize: 15px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

-   **Numbers:** All Indonesian Rupiah prices (`Rp 25.000`) use `tabular-nums` so prices align cleanly across product cards.

## Layout & Spacing

The storefront follows a **mobile-first fluid layout** inside a **1200px max-width container** on desktop, built on an **8px spacing scale** (with a `4px` half-step for tight icon-label pairs). Generous vertical section padding (`64px` on desktop, `40px` on mobile) lets each food photograph and product card breathe.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 40px
  section-lg: 64px
  page-margin: 20px
```

-   **Responsive reflow:** Single-column stack on mobile (`< 768px`), 2-column split for Hero and Categories on tablet/desktop (`>= 768px`), and 3-column grid for Featured Products on desktop (`>= 1024px`).

## Elevation & Depth

Depth is achieved primarily through **tonal layering** (`#F6EBDD` cream background beneath `#FFFBFF` warm-white cards and `#ECE1D3` secondary bands) paired with **subtle hairline borders** (`1px solid` using `outline-variant` `#CFC5B8`). Shadows are kept minimal and warm-tinted only on sticky headers or elevated hover states—never heavy dark drop shadows.

## Shapes

Corners are **softly rounded** to mirror the warm, pillowy texture of freshly baked martabak manis.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 16px
  lg: 24px
  full: 9999px
```

-   **Buttons & pills:** `rounded-full` (`9999px`) for primary CTAs and category pills, or `rounded` (`12px`) for compact action buttons inside product cards.
-   **Product & category cards:** `rounded-md` (`16px`), with inner photography stepping down to `rounded` (`12px`).

## Motion & Micro-interaction

Interactions feel **crisp, warm, and immediate**. Hovering a product card gently lifts its border contrast and image scale (`transform` only); button presses land within `120ms`. Nothing loops or bounces distractingly.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

-   **Language & Tone:** Natural, warm, everyday Indonesian (**Bahasa Indonesia**) that feels like a trusted local bakery in Lamongan—friendly, appetizing, and direct, never stiff or overly corporate.
-   **Capitalisation:** Title Case for navigation links, brand name, and product names; Sentence case for descriptions and delivery notices.
-   **Action labels:** Clear verb phrases (`Pesan Sekarang`, `Tambah ke Keranjang`, `Lihat Menu`).
-   **Currency & Location:** Format prices as `Rp 25.000` (dot thousand separator, no decimals). Always state delivery coverage clearly as **Kecamatan Sekaran, Kabupaten Lamongan**.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
