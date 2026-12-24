---
name: anti-ai-slop-design-audit
description: Strict visual, layout, and UI craft audit that detects and eliminates generic AI-generated aesthetics (purple SaaS gradients, centered-everything templates, fake stats, emoji clutter, weak hierarchy, and contrast failures) before shipping websites, decks, or social graphics.
---

# Anti-AI-Slop Design Audit

Run this checklist before shipping any landing page, portfolio, pitch deck, or client visual. Return a **PASS**, **WARN**, or **BLOCK** verdict with exact file/component fixes.

## 1. Visual & Aesthetic Bans (BLOCK on Violation)

1. **No Default AI Purple/Neon Gradients:** Reject generic dark-indigo + violet/cyan glow cards unless explicitly mandated by the client's established brand palette.
2. **No Centered-Everything Layouts:** Vary alignment intentionally (asymmetric editorial grids, left-aligned copy blocks with structured margins, clear primary/secondary visual hierarchy).
3. **No Synthetic CSS Pseudo-3D Mockups:** Do not fake product photography or device scenes with crude stacked CSS boxes when real screenshots, clean vector schematics, or genuine photography should be used.
4. **No Emoji Clutter in Professional UI:** Strip decorative emojis from navigation bars, feature cards, section headers, and buttons. Use crisp, uniform-stroke SVG icons (`1.5px` or `2px` consistent weight) instead.
5. **No Fake Social Proof or Invented Metrics:** Never ship placeholder testimonials, fabricated star ratings, or unverified metrics (`"10,000+ users"`, `"99.9% uptime"`). Every number must trace to a verified source.
6. **No Wall-of-Cards Bento Bloat:** If every section is a 3-column rounded card grid with identical padding and drop shadows, flatten the hierarchy — mix full-bleed bands, typographic callouts, comparison tables, and whitespace.

## 2. Typography & Spacing Precision

- **Hierarchy Ratio:** Display headline should be at least `2.2x` body size on desktop; limit to 2 font families maximum (1 expressive display or editorial serif/grotesk + 1 high-legibility UI sans/mono).
- **Measure (Line Length):** Keep body paragraphs between `55` and `72` characters per line (`max-w-prose` / `60ch-68ch`).
- **Optical Alignment:** Align icons to cap-height, tighten display tracking (`-0.02em` to `-0.04em`), and keep body line-height between `1.5` and `1.65`.

## 3. Accessibility & Real-Device Sanity (WCAG 2.1 AA)

- **Contrast Ratios:** Normal text `>= 4.5:1`, large text (`>= 24px` or `18.66px` bold) and UI controls `>= 3.0:1`. Test in both Light and Dark themes if supported.
- **Viewport Squeeze Check:** Verify layout usability at mobile (`375px`), tablet (`768px`), and short laptop viewports (`1024x700`) so sticky headers and sidebars never crush the main content.
- **Reduced Motion:** Wrap non-essential CSS/JS animations in `@media (prefers-reduced-motion: reduce)`.

## 4. Output Format

Report findings strictly in this order:
1. **Verdict:** `PASS` | `WARN` | `BLOCK`
2. **Critical Fixes (Must Fix Before Shipping):** Exact file/element + exact change.
3. **Polish Upgrades:** High-leverage typography, spacing, or visual-rhythm improvements.
