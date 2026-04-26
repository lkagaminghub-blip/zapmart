# Design Brief

## Direction

Playful Pop Grocery — A fast, friction-free quick-commerce experience with vibrant energy and consumer-friendly warmth. Hot pink is the hero; clean typography creates clarity.

## Tone

Energetic and approachable. Fast-paced, task-focused interface designed for time-pressured shoppers who value instant gratification and visual delight.

## Differentiation

Hot pink (#FF2D55) discount badges and CTAs cut through neutral backgrounds; category tiles with emoji icons create visual scanning shortcuts; sticky header + floating cart button signal speed and urgency.

## Color Palette

| Token      | OKLCH           | Role                    |
| ---------- | --------------- | ----------------------- |
| background | 0.98 0.005 280  | Light neutral canvas    |
| foreground | 0.18 0.02 280   | Dark text               |
| primary    | 0.58 0.26 325   | Hot pink CTAs & badges  |
| secondary  | 0.94 0.02 280   | Subtle backgrounds      |
| muted      | 0.94 0.02 280   | Disabled/inactive state |
| accent     | 0.58 0.26 325   | Same as primary         |

## Typography

- Display: Space Grotesk — bold section headers, category labels, price emphasis
- Body: Plus Jakarta Sans — product names, descriptions, UI copy, buttons
- Mono: JetBrains Mono — order numbers, technical details (if needed)
- Scale: Hero `text-5xl md:text-7xl font-bold`, h2 `text-3xl font-bold tracking-tight`, label `text-sm font-semibold`, body `text-base`

## Elevation & Depth

Cards sit on a flat light background with subtle shadows (shadow-sm for cards, shadow-elevated for modals). No layered depth — clean, readable, scannable.

## Structural Zones

| Zone              | Background       | Border                    | Notes                                 |
| ----------------- | ---------------- | ------------------------- | ------------------------------------- |
| Header/Sticky Nav | card (white)     | border-b light grey       | Delivery address, search, cart badge  |
| Content Sections  | background       | —                         | Alternating: hero, categories, cards  |
| Category Tiles    | secondary        | —                         | Pill-shaped, rounded-full             |
| Product Cards     | card (white)     | border light subtle       | Image, name, price, discount badge   |
| Sticky CTA Footer | card + elevated  | border-t light            | "Proceed to Checkout" button in pink  |

## Spacing & Rhythm

Spacious 1.5rem sections with 1rem micro-spacing inside cards. Content breathing room between hero, categories, and product grid. Discount badges use tight padding (0.25rem) for contrast against spacious card padding.

## Component Patterns

- Buttons: hot pink primary (#58 0.26 325), white text, rounded-lg, shadow-elevated on hover
- Cards: white background, subtle border, rounded-lg (0.75rem), shadow-sm
- Badges: hot pink pills (rounded-full), white text, tight padding, 0.75rem radius

## Motion

- Entrance: fade-in (0.3s) for product cards on load
- Hover: shadow-lg on cards, slight scale-up on button CTA
- Decorative: slide-up (0.3s) for sticky footer cart button

## Constraints

- No dark mode (light only) — quick-commerce requires bright, optimistic aesthetic
- No full-page gradients — card-based hierarchy is sufficient
- Icons/emojis required in category tiles for visual scanning

## Signature Detail

Hot pink discount badges shaped as rounded pills with percentage text — instant visual hierarchy. Combines brand color with shape language (pill = friendly, quick, actionable).

