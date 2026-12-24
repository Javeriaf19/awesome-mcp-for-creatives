---
name: brand-identity-system
description: Structured workflow to transform a founder's brief into a cohesive, print-and-web-ready brand identity system covering color tokens with WCAG AA verification, typography scales, logo clear-space rules, imagery direction, and developer handoff tokens.
---

# Brand Identity System Architect

Use this workflow when building a brand identity from scratch or auditing an inconsistent brand across web, social, and print.

## Step 1: Positioning & Visual Tension (Before Picking Colors)

Extract 4 concrete constraints from the brief — never start with generic adjectives ("modern, clean, sleek"):
- **Audience & Context:** Who buys this, and where do they first encounter the brand (mobile feed, print packaging, enterprise deck, developer docs)?
- **One Memorable Tension:** Pair two specific worlds (e.g., *editorial print warmth + precision developer tooling*, or *heritage textile craft + minimalist packaging*).
- **Anti-References:** Name 2 visual clichés in the category this brand must explicitly avoid.
- **Voice in 3 Rules:** Concrete "We say X, never Y" pairs.

## Step 2: Color Architecture (60 / 30 / 10 Rule)

Define exact values in **HEX**, **RGB**, and **CMYK** (when print is required):
- **Primary Canvas (60%):** Background/surface neutrals (avoid pure `#000000` or harsh `#FFFFFF` when warm off-white or deep charcoal reads better).
- **Secondary Structure (30%):** Surface cards, borders, secondary typography.
- **Signature Accent (10%):** Single high-conviction brand color reserved for primary CTAs and focal marks.
- **Semantic States:** Success, warning, error tokens tuned to the same saturation family.
- **Mandatory Contrast Gate:** Verify every text/background pair meets WCAG 2.1 AA (`>= 4.5:1` for body text, `>= 3:1` for UI controls).

## Step 3: Typography Hierarchy & Scale

Specify exact font pairings, weights, tracking, and line-height for:
- **Display / Hero** (`clamp(...)` responsive sizing, tight tracking `-0.02em` to `-0.04em`)
- **Section Headings (H2–H3)**
- **Body & Long-Form** (`16px` minimum base, `1.5–1.65` line-height)
- **Micro / Eyebrow / Metadata** (uppercase tracked labels or monospace numerals)

## Step 4: Logo & Asset Stress Tests

Before approving any logo or mark, verify all 4 tests:
1. **16px Favicon Test:** Still recognizable at `16x16px`?
2. **1-Color Ink Test:** Works in solid black on white and solid white on dark with zero gradients?
3. **Clear-Space Rule:** Minimum safe padding defined relative to a geometric unit of the mark (e.g., `1x` cap-height of the wordmark).
4. **Export Matrix:** Deliver clean `SVG` (outlined paths, explicit `viewBox`), `PNG` (`2x`/`3x` transparent), and `PDF/EPS` (CMYK, `300 DPI`, `3mm` bleed for print).

## Step 5: Developer Token Handoff

Always output a copy-paste `:root` CSS custom properties block (or JSON design tokens) so design and engineering stay in 1:1 parity from day one.
