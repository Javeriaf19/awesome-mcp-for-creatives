---
name: print-packaging-preflight
description: Pre-press and packaging QA checklist for physical print deliverables (boxes, sleeves, notebooks, stickers, brochures, and labels). Audits CMYK color space, 300 DPI raster resolution, bleed and safe zones, die-line overprint separation, barcode contrast, and regional compliance before sending files to press.
---

# Print & Packaging Pre-Flight QA

A single digital typo takes 10 seconds to fix; a single print mistake can ruin an entire production run. Run this pre-flight audit on every packaging die-line, stationery cover, brochure, or sticker sheet **before exporting final press PDFs**.

## 1. Document Geometry & Die-Line Separation (BLOCK on Failure)

- **Exact Physical Dimensions:** Verify width, height, spine/gusset width, and fold-flap measurements match the printer's vendor die-line to `0.1 mm` / `0.01 in`.
- **Bleed Allowance:** Extend all edge-touching backgrounds, patterns, and photographs at least **`3 mm` (`0.125 in`)** past the trim line on every side.
- **Safe Zone Margin:** Keep all logos, body text, barcodes, and critical borders at least **`3–5 mm` (`0.125–0.2 in`)** inside the trim and crease/fold lines.
- **Die-Line Spot Layer:** Place cut lines (solid), crease/fold lines (dashed), and perforation marks on a **separate locked top layer** named `DIELINE`, assigned a dedicated Spot Color (`100%` Magenta or Cyan) set to **Overprint Stroke** so the printer can strip it cleanly without knocking out underlying ink.

## 2. Color Space, Ink Density & Resolution

- **Color Mode:** Confirm document and all linked raster assets are **`CMYK`** (or declared Pantone Spot inks) — never ship raw `RGB` artwork to offset press.
- **Rich Black vs. Small Text Black:**
  - Small body text (`< 12 pt`) and barcodes must use **`100% K` only** (`C:0 M:0 Y:0 K:100`) set to Overprint to prevent multi-plate registration blur.
  - Large solid black backgrounds (`> 20 mm`) use balanced **Rich Black** (e.g., `C:40 M:30 Y:30 K:100`) staying under the press Total Ink Coverage limit (`<= 280–300%`).
- **Raster Resolution:** All embedded/linked photos and textures must be **`>= 300 DPI`** at `100%` final print scale (line art `>= 600–1200 DPI`).

## 3. Typography, Vectors & Non-Destructive Craft

- **Minimum Legible Font Size:** Regular sans/serif body copy `>= 6 pt` (`>= 7 pt` for light reversed-out white text on dark CMYK backgrounds).
- **Fonts Outlined / Embedded:** Outline fonts (`Create Outlines`) on final press exports (while always keeping an editable live-text master file saved separately!) and verify zero missing links.
- **Strict Non-Destructive Rule:** When adjusting a single panel, extending bleed, or updating a legal SKU line, never alter preserved original illustrations, textile motifs, or approved client artwork.

## 4. Barcode, QR & Regional Compliance Check

- **Barcode / QR Readability:** Pure `100% K` bars on solid white/light background (`>= 80%` contrast), never placed across a fold/crease, with full quiet zone intact.
- **Mandatory Panel Metadata:** Verify net weight/volume, ingredients/material composition, manufacturer/distributor address, batch/expiry placeholder, and required regional recycling marks (e.g., EU PPWR / local disposal icons) are present and unobstructed.

## 5. Final Export Checklist (`PDF/X-4` or `PDF/X-1a`)

1. Verdict: `PRESS-READY` | `HOLD (Fix Before Printer)`
2. List every blocking issue by exact panel/layer + exact numeric fix.
3. Confirm both deliverables exist: `Editable_Master` (`.ai` / `.indd`) + `Press_Ready` (`.pdf` with crop marks & `3 mm` bleed).
