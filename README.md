<div align="center">

<img src="assets/social-preview.png" alt="Yuzu OS — The Open-Source AI Operating System for Creative Studios" width="100%" />
<br/><br/>

# Yuzu OS
### The Open-Source AI Operating System for Creative Studios, Designers & Solo Founders

**Creator & Maintainer**: [Javeria Farhan](https://www.javeriafarhan.me)  
**Architecture**: Model Context Protocol (MCP) + Open Agent Skills Standard (`SKILL.md`) + Human-in-the-Loop Security  
**License**: MIT Open Source (Open-Core Foundation for Yuzu Cloud)  

<p align="center">
  <a href="https://modelcontextprotocol.io"><img src="https://img.shields.io/badge/MCP-Compatible-111318?style=for-the-badge" alt="MCP Compatible" /></a>
  <a href="skills/README.md"><img src="https://img.shields.io/badge/Agent_Skills-8_Modules-F5C542?style=for-the-badge&labelColor=111318" alt="Agent Skills" /></a>
  <a href="bin/yuzu-doctor.mjs"><img src="https://img.shields.io/badge/CLI-yuzu--doctor-34D399?style=for-the-badge&labelColor=111318" alt="yuzu-doctor CLI" /></a>
  <a href="stacks/README.md"><img src="https://img.shields.io/badge/Starter_Stacks-4_Configs-111318?style=for-the-badge" alt="Starter Stacks" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge&labelColor=111318" alt="License: MIT" /></a>
</p>

<p align="center">
  <a href="#1-executive-summary-new-to-ai-agents-read-this-first"><strong>OVERVIEW</strong></a> |
  <a href="#2-real-life-scenario-tuesday-1130-pm-with-4-active-clients"><strong>THE STORY</strong></a> |
  <a href="#3-system-architecture--safety-pipeline"><strong>ARCHITECTURE</strong></a> |
  <a href="stacks/README.md"><strong>STACKS</strong></a> |
  <a href="skills/README.md"><strong>SKILLS</strong></a> |
  <a href="#8-open-core-business-model--yuzu-cloud-saas-roadmap"><strong>SAAS ROADMAP</strong></a> |
  <a href="CONTRIBUTING.md"><strong>CONTRIBUTING</strong></a> |
  <a href="LICENSE"><strong>LICENSE</strong></a>
</p>

| Layer | What You Get Today | Compatible Clients | Direct Access |
| :--- | :--- | :--- | :--- |
| **MCP Starter Stacks** | 4 copy-paste JSON configs (Design, Video, 3D, Solo Studio) | Claude Code, Cursor, Codex, Antigravity, Windsurf | [`/stacks/`](./stacks/README.md) |
| **Production Agent Skills** | 8 sanitized `SKILL.md` playbooks (Anti-Slop, Brand Veto, Print Pre-Flight, SOW, Reels, HITL) | Any Agent Skills / Markdown-capable AI client | [`/skills/`](./skills/README.md) |
| **`yuzu-doctor` CLI** | Zero-dependency Node.js MCP auditor (token bloat, secret leaks, HITL blast-radius check) | Node.js 18+ (`node bin/yuzu-doctor.mjs`) | [`bin/yuzu-doctor.mjs`](./bin/yuzu-doctor.mjs) |
| **Curated MCP Directory** | 25+ vetted creative, freelance & media MCP servers (zero infra bloat) | Open Model Context Protocol (MCP) | [Jump to Directory](#7-curated-creative-mcp-server-directory) |
| **Custom Setup & Yuzu Cloud** | Private agency backend builds & early access to hosted SaaS | Studios, Agencies & Solo Founders | [`javeriafarhan.me`](https://www.javeriafarhan.me) |

</div>

---

## Table of Contents

- [1. Executive Summary (New to AI Agents? Read This First)](#1-executive-summary-new-to-ai-agents-read-this-first)
- [2. Real-Life Scenario: Tuesday 11:30 PM With 4 Active Clients](#2-real-life-scenario-tuesday-1130-pm-with-4-active-clients)
- [3. System Architecture & Safety Pipeline](#3-system-architecture--safety-pipeline)
- [4. Quick Start: Run Yuzu OS in 3 Simple Steps](#4-quick-start-run-yuzu-os-in-3-simple-steps)
- [5. Copy-Paste Starter Stacks (`/stacks/`)](#5-copy-paste-starter-stacks)
- [6. Production Creative Agent Skills (`/skills/`)](#6-production-creative-agent-skills)
- [7. Curated Creative MCP Server Directory](#7-curated-creative-mcp-server-directory)
  - [7.1 Design & Creative Tools](#71-design--creative-tools)
  - [7.2 Client & Freelance Ops](#72-client--freelance-ops)
  - [7.3 Content, Media & Social](#73-content-media--social)
  - [7.4 Docs, Files & Knowledge Base](#74-docs-files--knowledge-base)
  - [7.5 Search & Inspiration Research](#75-search--inspiration-research)
  - [7.6 Dev Tools (for Designers & Builders)](#76-dev-tools-for-designers--builders)
  - [7.7 Official & Reference Servers](#77-official--reference-servers)
  - [7.8 Companion Engineering, Evals & Security Repos](#78-companion-engineering-evals--security-repos)
- [8. Open-Core Business Model & Yuzu Cloud SaaS Roadmap](#8-open-core-business-model--yuzu-cloud-saas-roadmap)
- [9. Security, Privacy & The "Lethal Trifecta" Rule](#9-security-privacy--the-lethal-trifecta-rule)
- [10. Custom Studio Setup, Early Access & Sponsorship](#10-custom-studio-setup-early-access--sponsorship)
- [11. Contributing, License & Creator](#11-contributing-license--creator)

---

## 1. Executive Summary (New to AI Agents? Read This First)

Most creative founders, designers, and video editors already use AI every day — yet they are still drowning in tab-switching, messy client emails, scope creep, and generic "AI-looking" outputs that take longer to fix than to make from scratch.

Why? Because **raw AI chat is blind to your tools and has zero taste.**

Existing Model Context Protocol (MCP) lists are built by backend engineers for backend engineers (Kubernetes clusters, enterprise SQL warehouses, DevOps pipelines). Creative studios do not need 500 server links. They need **one clean, trustworthy studio backend** that connects their actual tools and enforces real craft.

**If you are completely new to AI agents, here is Yuzu OS in plain English:**

* **MCP Stacks (`/stacks/`) give your AI hands.** Instead of copying and pasting between 7 open tabs, MCP lets your AI talk directly to **Figma, Canva, Blender, Gmail, Notion, Google Drive, and FFmpeg**. You pick one ready-made JSON config for your role and connect in 60 seconds.
* **Agent Skills (`/skills/`) give your AI taste, pricing sense, and brakes.** Skills are simple Markdown instruction files (`SKILL.md`) that teach your AI how to audit generic AI slop, build WCAG-safe brand systems, write protective 3-tier client proposals, pace 45-second Reels, and **stop before sending any external email or touching a live client file without your approval.**

> **Zero coding degree required.** If you can copy a file into a folder, you can run Yuzu OS today.

<p align="center">
  <img src="assets/yuzu-before-after.png" alt="Before Yuzu OS vs With Yuzu OS Operational Comparison" width="100%" />
</p>
<p align="center">
  <em>Figure 1: Operational Shift — Moving from fragmented AI chat, copy-paste admin, and generic outputs to a lean, protected Yuzu OS studio backend.</em>
</p>

---

## 2. Real-Life Scenario: Tuesday 11:30 PM With 4 Active Clients

To understand why creative freelancers and boutique agencies hit a ceiling — even when they have plenty of talent — look at an ordinary week in a solo creative studio:

### The Situation
It is 11:30 PM on a Tuesday. **Aisha**, a solo brand designer and creative technologist, is juggling 4 active client projects:
- **Client A** just emailed 6 scattered feedback notes on a landing page redesign.
- **Client B** had a 30-minute discovery call this morning and is waiting on a custom proposal + Scope of Work before paying a deposit.
- **Client C** needs 3 short-form Reels cut and captioned for a morning launch.
- **Client D** wants a brand guidelines refresh with clean web tokens for their developer.

### The Hidden Bottleneck (Where Revenue Leaks)
1. **Context-Switching Tax:** Aisha spends **14+ hours every week** copying notes from Gmail to Notion, hunting assets in Google Drive, rewriting proposals from scratch, and formatting decks instead of doing high-value creative direction.
2. **The Generic AI Trap:** When she asks a raw AI chat to help, it hands back generic purple SaaS gradients, robotic buzzwords (*"elevate your digital landscape"*), and a weak proposal with zero revision caps — leaving her exposed to endless unpaid revisions.
3. **Automation Anxiety:** She refuses to wire up aggressive "autonomous" bots because one hallucinated email to a paying client or one leaked asset between Client A and Client B could destroy her reputation overnight.

### The Yuzu OS Intervention
With **Yuzu OS** running behind her creative workspace:
1. **Discovery-to-Proposal in 4 Minutes:** Gmail + Notion MCP pull Client B's call notes, and `creative-client-proposal-sow` drafts a 3-tier value-based proposal complete with `50/50` milestones, a `2-round` revision cap, and IP-transfer-on-final-payment terms.
2. **Pre-Ship Craft Gate:** Before Client A's landing page goes out, `anti-ai-slop-design-audit` flags low-contrast buttons, centered-card monotony, and mobile viewport crowding so every deliverable looks genuinely senior-designed.
3. **Strict Human-in-the-Loop Firewall:** `solo-agency-hitl-ops` lets the AI read briefs, organize files, and draft every reply automatically — then **hard-stops** and displays the exact message for Aisha's 1-click approval before anything ever leaves her inbox.

| Studio Metric | Raw AI Chat + Manual Tabs | With Yuzu OS Studio Backend |
| :--- | :--- | :--- |
| **Weekly Admin & Proposal Prep** | 14+ hours/week | ~3–4 hours/week (drafted & structured automatically) |
| **Visual & Copy Quality Floor** | Inconsistent generic AI templates | Enforced Anti-AI-Slop + WCAG 2.1 AA + Human Voice rules |
| **Scope Creep & Unpaid Revisions** | Frequent (vague deliverables) | Blocked upfront via 3-tier SOWs & explicit revision caps |
| **Client Data & Email Safety** | High risk or zero automation | Safe Reads + Local Drafts + Mandatory HITL Approval Gate |
| **Billable Capacity** | Capped by manual busywork | Freed to take higher-ticket retainers or scale a small team |

---

## 3. System Architecture & Safety Pipeline

Yuzu OS is built on a **4-stage deterministic studio pipeline**. Instead of letting an LLM improvise blindly with live tools, every request passes through structured tool stacks, craft skills, and a security firewall before reaching a client.

<p align="center">
  <img src="assets/yuzu-architecture.png" alt="Yuzu OS 4-Stage Studio Architecture and HITL Pipeline" width="100%" />
</p>
<p align="center">
  <em>Figure 2: Yuzu OS Architecture — Separating MCP tool access (Hands), SKILL.md playbooks (Taste & Standards), and the HITL Safety Gate (Brakes) before shipping client deliverables.</em>
</p>

```mermaid
flowchart LR
    A["Incoming Brief<br/>(Gmail / Drive / Notion)"] --> B["Stage 1: Connect<br/>MCP Starter Stack<br/>(Read-Only)"]
    B --> C["Stage 2: Direct<br/>Production SKILL.md<br/>(Craft + SOW + QA)"]
    C --> D{"Stage 3: Protect<br/>HITL Safety Gate<br/>(Human Approval)"}
    D -->|"Approved"| E["Stage 4: Ship<br/>Client Deliverable / Send"]
    D -->|"Revise"| C
```

---

## 4. Quick Start: Run Yuzu OS in 3 Simple Steps

You do not need to install everything in this repository. Follow the **Rule of 5–6** and start lean:

### Step 1 — Pick Your Role Stack (`/stacks/`)
Open [`/stacks/`](./stacks/README.md) and copy the single JSON config that fits your workflow into your AI client (Claude Desktop, Cursor, Antigravity, or Codex). Replace the placeholder keys with your own environment variables.

### Step 2 — Drop In Your Skills (`/skills/`)
Copy the [`/skills/`](./skills/README.md) folders into your agent's skills directory:
- **Claude Code / Codex:** `.claude/skills/<skill-name>/SKILL.md`
- **Antigravity:** `~/.gemini/config/skills/<skill-name>/SKILL.md`
- **Cursor / Windsurf:** `.cursor/rules/` or project rules

### Step 3 — Audit Your Config With `yuzu-doctor` (Zero Dependencies!)
Before connecting your AI client, run the built-in zero-dependency CLI to catch token bloat (`> 6` servers), hardcoded API key leaks, and unguarded external-write tools:

```sh
node bin/yuzu-doctor.mjs stacks/
# Or audit your local Claude Desktop / Cursor MCP config:
node bin/yuzu-doctor.mjs path/to/claude_desktop_config.json --json

# Run unit tests (Node 18+ built-in test runner):
npm test
```

### Step 4 — Run Your First Production Workflow
Try any of these immediately in your AI chat:
- *"Run `anti-ai-slop-design-audit` on my landing page and list every critical fix."*
- *"Use `creative-client-proposal-sow` to turn these discovery notes into a 3-tier proposal with revision caps."*
- *"Plan a 45-second product Reel using `short-form-video-pacing` with `-14 LUFS` audio targets."*

---

## 5. Copy-Paste Starter Stacks

Skip configuration guesswork. Grab a ready-to-use JSON config from [`/stacks/`](./stacks/README.md):

| Role | Config File | Included MCP Servers | Best For |
| :--- | :--- | :--- | :--- |
| **Brand & UI Designer** | [`stacks/brand-designer.json`](./stacks/brand-designer.json) | Figma · Notion · Local Filesystem | Design tokens, component handoff, client brand kits |
| **Video Editor & Reels** | [`stacks/video-editor.json`](./stacks/video-editor.json) | FFmpeg · ElevenLabs · Local Filesystem | Batch cuts, loudness normalization, voiceovers |
| **3D & Creative Tech** | [`stacks/3d-creative-tech.json`](./stacks/3d-creative-tech.json) | Blender · Figma · Playwright | Procedural 3D scenes, visual QA screenshots |
| **Solo Studio / Agency** | [`stacks/solo-founder-agency.json`](./stacks/solo-founder-agency.json) | Notion · GitHub · Local Filesystem | Client pipelines, proposals, multi-project ops |

---

## 6. Production Creative Agent Skills

Every module in [`/skills/`](./skills/README.md) follows the open Agent Skills format (`SKILL.md` with clean YAML frontmatter) and is 100% sanitized for public or agency use:

| Skill | Module | Best Paired With | What It Enforces |
| :--- | :--- | :--- | :--- |
| **Anti-AI-Slop Design Audit** | [`anti-ai-slop-design-audit`](./skills/anti-ai-slop-design-audit/SKILL.md) | Figma, Playwright | Catches generic AI gradients, weak hierarchy, fake stats, and WCAG 2.1 AA contrast failures before shipping. |
| **Brand Identity System** | [`brand-identity-system`](./skills/brand-identity-system/SKILL.md) | Figma, Filesystem | Turns founder briefs into 60/30/10 WCAG-verified color tokens, typography scales, and 16px/1-color logo stress tests. |
| **Creative Proposal & SOW** | [`creative-client-proposal-sow`](./skills/creative-client-proposal-sow/SKILL.md) | Gmail, Notion, Drive | Converts discovery notes into 3-tier value proposals with revision caps, milestones, delay clauses, and IP transfer terms. |
| **Editorial Carousel & Hooks** | [`editorial-carousel-and-hooks`](./skills/editorial-carousel-and-hooks/SKILL.md) | Canva, Notion, Exa | 6-stage visual narrative spine, 4 hook mistake checks, `1+1=3` text-visual asymmetry, and human-voice copy filters. |
| **Short-Form Video Pacing** | [`short-form-video-pacing`](./skills/short-form-video-pacing/SKILL.md) | FFmpeg, ElevenLabs | 0-3s visual retention hooks, beat timing, safe-zone captions, sparse editorial SFX, and `-14 LUFS` mix targets. |
| **Solo Studio HITL Ops** | [`solo-agency-hitl-ops`](./skills/solo-agency-hitl-ops/SKILL.md) | Gmail, Calendar, Notion | Lethal Trifecta defense, Read vs. Write approval matrix, prompt-injection isolation, and low-burnout weekly ops. |
| **Brand Governance & Veto** | [`brand-governance-veto`](./skills/brand-governance-veto/SKILL.md) | Figma, Playwright, Filesystem | Programmatic Brand Veto Engine using [`brand.tokens.example.json`](./skills/brand-governance-veto/brand.tokens.example.json) to block off-brand UI and AI slop. |
| **Print & Packaging Pre-Flight** | [`print-packaging-preflight`](./skills/print-packaging-preflight/SKILL.md) | Filesystem, Drive | Physical print & die-line QA: CMYK, 300 DPI, 3mm bleed, spot overprint die-line layer, barcode contrast & compliance. |

---

## 7. Curated Creative MCP Server Directory

Every server below is vetted for real creative, freelance, and solo-studio workflows — with honest notes on when to use it and when to skip it.

### 7.1 Design & Creative Tools

| Server | What it does | Honest Notes & Recommendation |
| :--- | :--- | :--- |
| **[Figma MCP](https://github.com/GLips/Figma-Context-MCP)** | Lets AI read Figma files, extract design tokens/components, generate code from frames, and inspect layouts. | **Must-have for UI/UX designers:** Closes the design-to-code gap without manual handoff specs. |
| **[Canva MCP](https://github.com/modelcontextprotocol/servers)** | Connects AI agents to Canva to create, edit, and export graphics, manage brand kits, and draft assets. | Great for high-volume social and content design where AI drafts initial templates. |
| **[ComfyUI / Stable Diffusion MCP](https://github.com/yannick-cw/comfyui-mcp)** | Triggers local or remote ComfyUI workflows for image generation, upscaling, and background removal. | Best if you already run Stable Diffusion or Flux locally and want conversational generation. |
| **[Blender MCP](https://github.com/ahujasid/blender-mcp)** | Controls Blender via natural language to build 3D scenes, apply materials, light shots, and render. | Powerful for 3D illustrators and motion designers building procedural scenes. |
| **[Cloudflare MCP](https://github.com/cloudflare/mcp-server-cloudflare)** | Manage Workers, KV, R2 asset storage, and DNS via natural language. | Useful once hosting client portfolios or landing pages; skip if you only deliver static design files. |

### 7.2 Client & Freelance Ops

| Server | What it does | Honest Notes & Recommendation |
| :--- | :--- | :--- |
| **[Gmail MCP](https://github.com/modelcontextprotocol/servers)** | Read, search, draft, and send emails directly through your AI assistant. | Pair with `solo-agency-hitl-ops` so AI drafts replies and waits for your approval before sending. |
| **[Google Calendar MCP](https://github.com/modelcontextprotocol/servers)** | Check availability, create/update events, and reason over client schedules in plain English. | Essential for auto-drafting discovery-call availability without tab-switching. |
| **[Google Drive MCP](https://github.com/modelcontextprotocol/servers/tree/main/src/gdrive)** | Search, read, and organize client briefs, PDFs, and brand assets on Google Drive. | Pulls briefs directly into your AI context instead of manual downloading and uploading. |
| **[Stripe MCP](https://github.com/stripe/agent-toolkit)** | Query payments, customer invoices, and subscription status via natural language. | Only connect once you invoice clients directly through Stripe; otherwise skip. |
| **[Airtable MCP](https://github.com/domdomegg/airtable-mcp)** | Read, update, and search Airtable bases for client CRM and project tracking. | Ideal if your studio pipeline or client portal already lives in Airtable. |

### 7.3 Content, Media & Social

| Server | What it does | Honest Notes & Recommendation |
| :--- | :--- | :--- |
| **[Zapier MCP](https://github.com/zapier/zapier-mcp)** | Gives AI access to 6,000+ app actions (social scheduling, Slack alerts, form triggers, webhooks). | **The Swiss Army knife:** Fastest way to connect niche tools without writing custom glue code. |
| **[Sofia MCP](https://github.com/badjilounes/sofia-mcp)** | Find a client’s photos in Sofia and schedule social posts with them. | **When to use:** You manage a client’s publishing calendar in Sofia. **When to skip:** You need offline editing or cannot grant OAuth access to a hosted service. |
| **[Notion MCP](https://github.com/suekou/mcp-notion-server)** | Read and write Notion databases, content calendars, project trackers, and moodboards. | Completes the studio loop if your roadmaps and deliverables live in Notion. |
| **[Media Toolkit / FFmpeg MCP](https://github.com/modelcontextprotocol/servers)** | Slice videos, convert formats, compress assets, and extract audio locally. | A lifesaver for video editors and motion designers needing fast batch media transforms. |

### 7.4 Docs, Files & Knowledge Base

| Server | What it does | Honest Notes & Recommendation |
| :--- | :--- | :--- |
| **[Filesystem MCP](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem)** *(Official)* | Permission-scoped read/write access to local project folders. | **Essential default:** Lets your agent read briefs, write code, and organize deliverables locally. |
| **[Fetch MCP](https://github.com/modelcontextprotocol/servers/tree/main/src/fetch)** *(Official)* | Fetches web pages and converts them to clean Markdown. | Lightweight alternative to browser automation when summarizing articles or competitor copy. |
| **[Obsidian MCP](https://github.com/calclavia/mcp-obsidian)** | Read/write access to your local Obsidian Markdown vault and notes. | Ideal for founders using Obsidian as a creative second brain. |

### 7.5 Search & Inspiration Research

| Server | What it does | Honest Notes & Recommendation |
| :--- | :--- | :--- |
| **[Brave Search MCP](https://github.com/modelcontextprotocol/servers/tree/main/src/brave-search)** *(Official)* | Fast web and local search directly inside your AI client. | Reliable for quick fact-checking and looking up current documentation. |
| **[Tavily MCP](https://github.com/tavily-ai/tavily-mcp)** | Search engine built for AI agents that returns pre-summarized, citation-backed facts. | Better than raw search when researching client industries or competitors. |
| **[Exa MCP](https://github.com/exa-labs/exa-mcp-server)** | Semantic search (*"Find pages conceptually similar to this"*). | Unmatched for finding design inspiration, case studies, and visual references. |

### 7.6 Dev Tools (for Designers & Builders)

| Server | What it does | Honest Notes & Recommendation |
| :--- | :--- | :--- |
| **[GitHub MCP](https://github.com/modelcontextprotocol/servers/tree/main/src/github)** *(Official)* | Search repositories, manage issues, review pull requests, and push code. | Essential once you ship portfolios, templates, or open-source creative tools. |
| **[Playwright MCP](https://github.com/executeautomation/mcp-playwright)** | Full browser automation — inspect live layouts, click flows, and capture screenshots. | Great for visual QA across mobile, tablet, and desktop viewports. |
| **[Git MCP](https://github.com/modelcontextprotocol/servers/tree/main/src/git)** *(Official)* | Read, diff, and manage local Git repositories. | Pairs with GitHub MCP for safe versioned edits. |
| **[Glide MCP](https://github.com/SrivarsanK/Glide)** | Local-first visual UI editor for React, Next.js, Vue, Svelte & Astro with 18 MCP tools and AST write-back. | Built for design engineers inspecting and editing live UI while syncing real source diffs. |

### 7.7 Official & Reference Servers

Baseline servers maintained by the **[Model Context Protocol](https://github.com/modelcontextprotocol/servers)** team:
* **[Filesystem](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem)** — Scoped local directory read/write.
* **[Fetch](https://github.com/modelcontextprotocol/servers/tree/main/src/fetch)** — Clean web-to-Markdown fetching.
* **[Git](https://github.com/modelcontextprotocol/servers/tree/main/src/git)** — Local Git operations.
* **[Memory](https://github.com/modelcontextprotocol/servers/tree/main/src/memory)** — Persistent graph memory across sessions.
* **[Sequential Thinking](https://github.com/modelcontextprotocol/servers/tree/main/src/sequentialthinking)** — Structured multi-step reasoning.
* **[Time](https://github.com/modelcontextprotocol/servers/tree/main/src/time)** — Timezone scheduling and conversion.

### 7.8 Companion Engineering, Evals & Security Repos

For design engineers and AI builders scaling Yuzu OS into production software, pair these six vetted open-source ecosystems with your MCP stacks:

| Domain | Recommended Open-Source Repos | Why It Matters in 2027-2030 |
| :--- | :--- | :--- |
| **System Design & Architecture** | [ByteByteGoHq/system-design-101](https://github.com/ByteByteGoHq/system-design-101), [donnemartin/system-design-primer](https://github.com/donnemartin/system-design-primer) | Visual architectural blueprints for caching, databases, and scalable backend systems. |
| **Stateful Agent Orchestration** | [mastra-ai/mastra](https://github.com/mastra-ai/mastra), [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph), [openai/openai-agents-sdk](https://github.com/openai/openai-agents-sdk) | Move beyond fragile single-turn prompts to stateful multi-step agent graphs with tracing and guardrails. |
| **AI Evals & Verification** | [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo), [confident-ai/deepeval](https://github.com/confident-ai/deepeval) | Run deterministic regression evals on prompts, tools, and agent outputs inside CI/CD. |
| **Security & Static Analysis** | [semgrep/semgrep](https://github.com/semgrep/semgrep), [aquasecurity/trivy](https://github.com/aquasecurity/trivy) | Automatically scan codebases and dependencies for OWASP flaws, CVEs, and secret leaks before merging. |
| **Context & Local AI Infra** | [ollama/ollama](https://github.com/ollama/ollama), [microsoft/markitdown](https://github.com/microsoft/markitdown), [rtk-ai/rtk](https://github.com/rtk-ai/rtk) | Run local open-weight models, convert docs to clean Markdown context, and trim terminal token bloat. |
| **Accessibility & UI Craft** | [dequelabs/axe-core](https://github.com/dequelabs/axe-core), [devicons/devicon](https://github.com/devicons/devicon), [layer5io/sistent](https://github.com/layer5io/sistent) | Automated WCAG 2.2 accessibility verification, crisp vector iconography, and accessible design systems. |

---

## 8. Open-Core Business Model & Yuzu Cloud SaaS Roadmap

Yuzu OS is built as a **transparent open-core product**. The starter stacks, curated directory, and core creative `SKILL.md` modules stay **free and MIT-licensed forever** — while **Yuzu Cloud** will package zero-config setup, OAuth security, and team governance into a hosted SaaS platform for solo founders and creative agencies.

<p align="center">
  <img src="assets/yuzu-cloud-roadmap.png" alt="Yuzu OS Open-Core to Yuzu Cloud SaaS Roadmap" width="100%" />
</p>
<p align="center">
  <em>Figure 3: Open-Core Product Trajectory — Free MIT-licensed Yuzu OS Core today, scaling into Yuzu Cloud Pro for solo founders and Yuzu Studio Teams for creative agencies.</em>
</p>

---

## 9. Security, Privacy & The "Lethal Trifecta" Rule

Giving an AI agent access to your studio inbox and Drive requires discipline. Yuzu OS enforces four non-negotiable operational rules:

1. **Break the Lethal Trifecta:** Never combine *(a) private client data* + *(b) untrusted external input (emails, PDFs, scraped pages)* + *(c) unapproved external writes* in a single autonomous loop. Always insert a Human-in-the-Loop checkpoint before step (c).
2. **Keep the Stack Lean (Rule of 5–6):** Never attach more than 5–6 MCP servers simultaneously — bloated tool schemas slow down models and cause mis-triggered calls.
3. **Zero Hardcoded Secrets:** Store all API keys in local environment variables or an encrypted vault; never commit `.env` files or tokens into Git.
4. **Strict Client Isolation:** Keep separate folders and context windows per client so metrics, pricing, and brand assets never cross-contaminate.

---

## 10. Custom Studio Setup, Early Access & Sponsorship

* **Done-For-You Studio Backend & Design Engineering:** Want a private Yuzu OS backend, custom brand system, high-converting website, or automated creative workflow built for your studio or startup? View work at **[javeriafarhan.me](https://www.javeriafarhan.me)** or email **javeriafarhan19@gmail.com** with subject `Yuzu OS Setup`.
* **Yuzu Cloud SaaS Early Access:** **Star** and **Watch** this repository to get first access when the hosted beta launches.
* **Sponsor Open-Source Development:** Support ongoing curation and new creative skills via the GitHub **Sponsor** button.

---

## 11. Contributing, License & Creator

Contributions are welcome — whether it is a vetted creative MCP server, a new role config in `/stacks/`, or a sanitized `SKILL.md` playbook in `/skills/`. Read **[CONTRIBUTING.md](CONTRIBUTING.md)** before opening a Pull Request.

* **License:** [MIT License](LICENSE) — free to use, fork, and adapt.
* **Creator & Lead Architect:** **[Javeria Farhan](https://github.com/Javeriaf19)** — Design Engineer & Creative Technologist ([Portfolio](https://www.javeriafarhan.me) · [LinkedIn](https://www.linkedin.com/in/javeriafarhan) · [Behance](https://www.behance.net/javeriafarhan1))
