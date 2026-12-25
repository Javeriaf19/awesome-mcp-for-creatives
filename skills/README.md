# Creative Agent Skills

Production-ready `SKILL.md` modules built for designers, creative directors, video editors, and solo studio founders. Every skill follows the open Agent Skills format (`name` + `description` YAML frontmatter + structured workflow) and works with **Claude Code**, **Codex**, **Cursor**, **Antigravity**, and **Windsurf**.

## Included Skills

| Skill | Folder | Best Used With (MCP) | What It Solves |
| :--- | :--- | :--- | :--- |
| **Anti-AI-Slop Design Audit** | [`anti-ai-slop-design-audit/SKILL.md`](./anti-ai-slop-design-audit/SKILL.md) | Figma, Playwright | Catches and removes generic AI UI patterns, weak hierarchy, and contrast failures before shipping. |
| **Brand Identity System** | [`brand-identity-system/SKILL.md`](./brand-identity-system/SKILL.md) | Figma, Filesystem | Turns a rough founder brief into WCAG-verified color tokens, typography scales, and brand guardrails. |
| **Creative Proposal & SOW** | [`creative-client-proposal-sow/SKILL.md`](./creative-client-proposal-sow/SKILL.md) | Gmail, Notion, Drive | Converts discovery notes into 3-tier proposals with clear revision caps, milestones, and IP clauses. |
| **Editorial Carousel & Hooks** | [`editorial-carousel-and-hooks/SKILL.md`](./editorial-carousel-and-hooks/SKILL.md) | Canva, Notion, Exa | Structures LinkedIn/Instagram carousels with scroll-stopping hooks and text-visual asymmetry. |
| **Short-Form Video Pacing** | [`short-form-video-pacing/SKILL.md`](./short-form-video-pacing/SKILL.md) | FFmpeg, ElevenLabs | Plans 30-60s Reels/Shorts with 0-3s visual hooks, beat timing, sparse SFX cues, and `-14 LUFS` audio targets. |
| **Solo Studio HITL Ops** | [`solo-agency-hitl-ops/SKILL.md`](./solo-agency-hitl-ops/SKILL.md) | Gmail, Calendar, Notion | Safe multi-agent studio operations with strict Human-in-the-Loop gates against accidental sends or prompt injection. |
| **Brand Governance & Veto** | [`brand-governance-veto/SKILL.md`](./brand-governance-veto/SKILL.md) | Figma, Playwright, Filesystem | Ingests `brand.tokens.json` to programmatically VETO off-palette colors, bad contrast, and AI-slop copy before shipping. |
| **Print & Packaging Pre-Flight** | [`print-packaging-preflight/SKILL.md`](./print-packaging-preflight/SKILL.md) | Filesystem, Drive | Physical print & die-line QA: CMYK, 300 DPI, 3mm bleed, spot overprint die-line layer, barcode quiet-zone & compliance. |

---

## How to Install (30 Seconds)

Copy any single skill folder (or the entire `skills/` directory) into your AI coding agent's skills path:

- **Claude Code / Codex:** Copy into `.claude/skills/<skill-name>/SKILL.md` (project) or `~/.claude/skills/<skill-name>/SKILL.md` (global).
- **Cursor:** Copy into `.cursor/rules/` or reference the `SKILL.md` path in your workspace rules.
- **Antigravity:** Copy into `~/.gemini/config/skills/<skill-name>/SKILL.md`.
- **Any MCP Client:** Paste the `SKILL.md` file into your project instructions or read it via Filesystem MCP.

---

## Contributing a Skill

Have a battle-tested creative workflow? Open a PR adding `skills/<your-skill-name>/SKILL.md`! Make sure your skill is:
- Practical and concrete (checklists, decision tables, exact thresholds — no vague motivational filler).
- Sanitized (zero private client data, API keys, or hardcoded local paths).
- Formatted with clean YAML frontmatter (`name` and `description`).
