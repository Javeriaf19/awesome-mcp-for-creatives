---
name: brand-governance-veto
description: Programmatic Brand Governance and Veto Engine. Ingests a studio or company's brand.tokens.json registry (allowed palette, typography, contrast floors, and forbidden AI-slop phrases) to audit and VETO off-brand UI, decks, social assets, or copy before client delivery.
---

# Brand Governance & Veto Engine

Raw AI generation produces volume, not taste. Use this skill as a **deterministic brand gatekeeper** before any UI component, landing page, pitch deck, or social asset reaches a founder or client.

## Step 1: Load the Brand Registry (`brand.tokens.json`)

Always read the project's `brand.tokens.json` (start from [`brand.tokens.example.json`](./brand.tokens.example.json)) before evaluating or generating anything. Never invent hex colors, font families, or tone rules when a brand registry exists.

## Step 2: Run the 5 Mandatory Veto Checks

Return **`VETO (DO NOT SHIP)`** immediately if ANY Critical rule fails:

| Check | Critical Veto Condition | Required Remediation |
| :--- | :--- | :--- |
| **1. Color Palette Lock** | Any primary surface, button, or accent uses an off-palette hex not declared in `brand.tokens.json` (e.g., default purple/cyan AI gradients). | Map every color strictly to an approved semantic token (`canvas`, `surface`, `ink`, `accent`). |
| **2. Typography Lock** | Uses an unapproved font family, more than 2 families total, or breaks display/body hierarchy ratio (`< 2.0x` on desktop heroes). | Enforce declared `display` and `body` families + optical tracking/line-height bounds. |
| **3. WCAG 2.1 AA Contrast** | Any text/background pair falls below `4.5:1` (normal text) or `3.0:1` (large text / UI controls). | Adjust foreground/background to the nearest compliant brand token pair. |
| **4. Voice & AI-Slop Blacklist** | Contains any forbidden buzzword from `voice.forbiddenWords` (`"delve"`, `"unlock"`, `"elevate"`, `"game-changer"`, `"landscape"`, `"seamlessly"`). | Rewrite in concrete, active plain English matching `voice.rules`. |
| **5. Fact & Attribution Lock** | Contains unverified metrics, placeholder testimonials, or cross-client data references. | Strip unverified claims or trace every number to a verified source file. |

## Step 3: Output Format (Deterministic Veto Diff)

Always respond with:
1. **Verdict:** `APPROVE` | `VETO (Fix Required)`
2. **Violations Table:** Exact file/element, violated token/rule, current value, and exact replacement token.
3. **Auto-Fixed Patch:** Ready-to-apply code, CSS tokens, or copy rewrite with zero off-brand drift.
