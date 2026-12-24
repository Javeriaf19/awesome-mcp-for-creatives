<p align="center"><img src="assets/social-preview.png" alt="Yuzu OS — The Open-Source AI Operating System for Creative Studios" width="100%" /></p>

<h1 align="center">Yuzu OS</h1>

<p align="center">
  <strong>The open-source AI operating system for creative studios, designers, video editors, and solo founders.</strong><br />
  Plug-and-play MCP tool stacks, production Agent Skills (<code>SKILL.md</code>), and safe client operations — with zero dev-infra bloat.
</p>

<p align="center">
  <a href="https://modelcontextprotocol.io"><img src="https://img.shields.io/badge/MCP-Compatible-111318?style=flat-square&logoColor=white" alt="MCP Compatible" /></a>
  <a href="skills/README.md"><img src="https://img.shields.io/badge/Agent_Skills-6_Modules-F5C542?style=flat-square&labelColor=111318" alt="Agent Skills" /></a>
  <a href="stacks/README.md"><img src="https://img.shields.io/badge/Starter_Stacks-4_Ready_Configs-111318?style=flat-square" alt="Starter Stacks" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-111318?style=flat-square" alt="MIT License" /></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-Welcome-10B981?style=flat-square&labelColor=111318" alt="PRs Welcome" /></a>
</p>

---

## New to AI Agents? Read This in 30 Seconds

Most AI tools give you a blank chat box and generic output. **Yuzu OS** turns your AI assistant (Claude Code, Codex, Cursor, Antigravity, or Windsurf) into a **structured creative studio backend** using two simple building blocks:

1. **MCP Stacks (`/stacks/`) — Give Your AI Hands:** Instead of copy-pasting between apps, MCP (Model Context Protocol) lets your AI connect directly to **Figma, Canva, Blender, Gmail, Notion, Google Drive, and FFmpeg**. Pick one JSON file for your role and connect in 60 seconds.
2. **Agent Skills (`/skills/`) — Give Your AI Taste & Safety Rules:** Skills are plain Markdown playbooks (`SKILL.md`) that stop AI from shipping generic "AI slop" designs, teach it how to write real proposals & SOWs, and block it from ever sending an email or deleting a file without your explicit approval.

> **No coding degree required.** If you can copy-paste a file into a folder, you can run Yuzu OS today.

---

## Why Creative Studios & Solo Founders Use Yuzu OS

* **Ship Client-Ready Craft, Not Generic AI Output:** Built-in Anti-AI-Slop visual audits, WCAG 2.1 AA contrast checks, and editorial storytelling rules.
* **Cut Admin Hours Without Hiring Early:** Automate inbox triage, discovery-to-proposal drafting, asset organization, and batch video prep while keeping a human approval gate on every external action.
* **Zero Dev-Infra Bloat:** Curated strictly for creative work — no Kubernetes, no complex cloud setup, and honest *"when to use / when to skip"* notes on every tool.
* **Built to Scale:** Free and MIT-licensed as an open-source core today, evolving into **Yuzu Cloud** for creative agencies and freelance teams.

---

## Quick Start (3 Simple Steps)

1. **Pick Your Role Stack:** Open [`/stacks/`](./stacks/README.md) and copy the JSON config that matches your work (Brand Designer, Video Editor, 3D/Creative Tech, or Solo Studio).
2. **Drop In Your Skills:** Copy any folder from [`/skills/`](./skills/README.md) into `.claude/skills/`, `~/.gemini/config/skills/`, or your AI editor's rules folder.
3. **Run Your First Studio Workflow:** Ask your AI to audit a landing page with `anti-ai-slop-design-audit`, draft a 3-tier client proposal with `creative-client-proposal-sow`, or plan a 45-second Reel with `short-form-video-pacing`.

---

## Table of Contents

- [01. Copy-Paste Starter Stacks (`/stacks/`)](#01-copy-paste-starter-stacks)
- [02. Production Creative Agent Skills (`/skills/`)](#02-production-creative-agent-skills)
- [03. Curated Creative MCP Directory](#03-curated-creative-mcp-directory)
  - [Design & Creative Tools](#design--creative-tools)
  - [Client & Freelance Ops](#client--freelance-ops)
  - [Content, Media & Social](#content-media--social)
  - [Docs, Files & Knowledge Base](#docs-files--knowledge-base)
  - [Search & Inspiration Research](#search--inspiration-research)
  - [Dev Tools (for Designers & Builders)](#dev-tools-for-designers--builders)
  - [Official & Reference Servers](#official--reference-servers)
- [04. Open-Source Core vs. Yuzu Cloud Roadmap](#04-open-source-core-vs-yuzu-cloud-roadmap)
- [05. Best Practices (Rule of 5-6)](#05-best-practices-rule-of-5-6)
- [06. Custom Studio Setup, Early Access & Sponsorship](#06-custom-studio-setup-early-access--sponsorship)
- [07. Contributing & License](#07-contributing--license)

---

## 01. Copy-Paste Starter Stacks

Skip configuration guesswork. Grab a ready-to-use JSON config from [`/stacks/`](./stacks/README.md) and add your API keys as environment variables:

| Role | Config File | Included MCP Servers | Best For |
| :--- | :--- | :--- | :--- |
| **Brand & UI Designer** | [`stacks/brand-designer.json`](./stacks/brand-designer.json) | Figma · Notion · Local Filesystem | Design tokens, component handoff, client brand kits |
| **Video Editor & Reels** | [`stacks/video-editor.json`](./stacks/video-editor.json) | FFmpeg · ElevenLabs · Local Filesystem | Batch cuts, loudness normalization, voiceovers |
| **3D & Creative Tech** | [`stacks/3d-creative-tech.json`](./stacks/3d-creative-tech.json) | Blender · Figma · Playwright | Procedural 3D scenes, visual QA screenshots |
| **Solo Studio / Agency** | [`stacks/solo-founder-agency.json`](./stacks/solo-founder-agency.json) | Notion · GitHub · Local Filesystem | Client pipelines, proposals, multi-project ops |

---

## 02. Production Creative Agent Skills

MCP servers connect your tools; **Skills (`SKILL.md`)** enforce studio standards, pricing protection, and security. Browse [`/skills/`](./skills/README.md):

| Skill | Module | Best Paired With | What It Does |
| :--- | :--- | :--- | :--- |
| **Anti-AI-Slop Design Audit** | [`anti-ai-slop-design-audit`](./skills/anti-ai-slop-design-audit/SKILL.md) | Figma, Playwright | Catches generic AI gradients, weak hierarchy, and WCAG AA contrast failures before shipping. |
| **Brand Identity System** | [`brand-identity-system`](./skills/brand-identity-system/SKILL.md) | Figma, Filesystem | Turns founder briefs into WCAG-verified color tokens, typography scales, and logo stress tests. |
| **Creative Proposal & SOW** | [`creative-client-proposal-sow`](./skills/creative-client-proposal-sow/SKILL.md) | Gmail, Notion, Drive | Converts discovery notes into 3-tier proposals with revision caps, milestones, and IP clauses. |
| **Editorial Carousel & Hooks** | [`editorial-carousel-and-hooks`](./skills/editorial-carousel-and-hooks/SKILL.md) | Canva, Notion, Exa | 6-stage visual narrative spine, 4 hook mistake checks, and human-voice copy filters. |
| **Short-Form Video Pacing** | [`short-form-video-pacing`](./skills/short-form-video-pacing/SKILL.md) | FFmpeg, ElevenLabs | 0-3s retention hooks, beat timing, safe-zone captions, sparse SFX, and `-14 LUFS` mix targets. |
| **Solo Studio HITL Ops** | [`solo-agency-hitl-ops`](./skills/solo-agency-hitl-ops/SKILL.md) | Gmail, Calendar, Notion | Human-in-the-Loop approval checkpoints and OWASP Agentic Security for solo creative studios. |

---

## 03. Curated Creative MCP Directory

Every server below is filtered for real creative and freelance workflows, with honest notes on when to use it and when to skip it.

### Design & Creative Tools

| Server | What it does | Honest Notes & Recommendation |
| :--- | :--- | :--- |
| **[Figma MCP](https://github.com/GLips/Figma-Context-MCP)** | Lets AI read Figma files, extract design tokens/components, generate code from frames, and inspect layouts. | **Must-have for UI/UX designers:** Closes the design-to-code gap without manual handoff specs. |
| **[Canva MCP](https://github.com/modelcontextprotocol/servers)** | Connects AI agents to Canva to create, edit, and export graphics, manage brand kits, and draft assets. | Great for high-volume social and content design where AI drafts initial templates. |
| **[ComfyUI / Stable Diffusion MCP](https://github.com/yannick-cw/comfyui-mcp)** | Triggers local or remote ComfyUI workflows for image generation, upscaling, and background removal. | Best if you already run Stable Diffusion or Flux locally and want conversational generation. |
| **[Blender MCP](https://github.com/ahujasid/blender-mcp)** | Controls Blender via natural language to build 3D scenes, apply materials, light shots, and render. | Powerful for 3D illustrators and motion designers building procedural scenes. |
| **[Cloudflare MCP](https://github.com/cloudflare/mcp-server-cloudflare)** | Manage Workers, KV, R2 asset storage, and DNS via natural language. | Useful once hosting client portfolios or landing pages; skip if you only deliver static design files. |

### Client & Freelance Ops

| Server | What it does | Honest Notes & Recommendation |
| :--- | :--- | :--- |
| **[Gmail MCP](https://github.com/modelcontextprotocol/servers)** | Read, search, draft, and send emails directly through your AI assistant. | Pair with `solo-agency-hitl-ops` so AI drafts replies and waits for your approval before sending. |
| **[Google Calendar MCP](https://github.com/modelcontextprotocol/servers)** | Check availability, create/update events, and reason over client schedules in plain English. | Essential for auto-drafting discovery-call availability without tab-switching. |
| **[Google Drive MCP](https://github.com/modelcontextprotocol/servers/tree/main/src/gdrive)** | Search, read, and organize client briefs, PDFs, and brand assets on Google Drive. | Pulls briefs directly into your AI context instead of manual downloading and uploading. |
| **[Stripe MCP](https://github.com/stripe/agent-toolkit)** | Query payments, customer invoices, and subscription status via natural language. | Only connect once you invoice clients directly through Stripe; otherwise skip. |
| **[Airtable MCP](https://github.com/domdomegg/airtable-mcp)** | Read, update, and search Airtable bases for client CRM and project tracking. | Ideal if your studio pipeline or client portal already lives in Airtable. |

### Content, Media & Social

| Server | What it does | Honest Notes & Recommendation |
| :--- | :--- | :--- |
| **[Zapier MCP](https://github.com/zapier/zapier-mcp)** | Gives AI access to 6,000+ app actions (social scheduling, Slack alerts, form triggers, webhooks). | **The Swiss Army knife:** Fastest way to connect niche tools without writing custom glue code. |
| **[Notion MCP](https://github.com/suekou/mcp-notion-server)** | Read and write Notion databases, content calendars, project trackers, and moodboards. | Completes the studio loop if your roadmaps and deliverables live in Notion. |
| **[Media Toolkit / FFmpeg MCP](https://github.com/modelcontextprotocol/servers)** | Slice videos, convert formats, compress assets, and extract audio locally. | A lifesaver for video editors and motion designers needing fast batch media transforms. |

### Docs, Files & Knowledge Base

| Server | What it does | Honest Notes & Recommendation |
| :--- | :--- | :--- |
| **[Filesystem MCP](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem)** *(Official)* | Permission-scoped read/write access to local project folders. | **Essential default:** Lets your agent read briefs, write code, and organize deliverables locally. |
| **[Fetch MCP](https://github.com/modelcontextprotocol/servers/tree/main/src/fetch)** *(Official)* | Fetches web pages and converts them to clean Markdown. | Lightweight alternative to browser automation when summarizing articles or competitor copy. |
| **[Obsidian MCP](https://github.com/calclavia/mcp-obsidian)** | Read/write access to your local Obsidian Markdown vault and notes. | Ideal for founders using Obsidian as a creative second brain. |

### Search & Inspiration Research

| Server | What it does | Honest Notes & Recommendation |
| :--- | :--- | :--- |
| **[Brave Search MCP](https://github.com/modelcontextprotocol/servers/tree/main/src/brave-search)** *(Official)* | Fast web and local search directly inside your AI client. | Reliable for quick fact-checking and looking up current documentation. |
| **[Tavily MCP](https://github.com/tavily-ai/tavily-mcp)** | Search engine built for AI agents that returns pre-summarized, citation-backed facts. | Better than raw search when researching client industries or competitors. |
| **[Exa MCP](https://github.com/exa-labs/exa-mcp-server)** | Semantic search (*"Find pages conceptually similar to this"*). | Unmatched for finding design inspiration, case studies, and visual references. |

### Dev Tools (for Designers & Builders)

| Server | What it does | Honest Notes & Recommendation |
| :--- | :--- | :--- |
| **[GitHub MCP](https://github.com/modelcontextprotocol/servers/tree/main/src/github)** *(Official)* | Search repositories, manage issues, review pull requests, and push code. | Essential once you ship portfolios, templates, or open-source creative tools. |
| **[Playwright MCP](https://github.com/executeautomation/mcp-playwright)** | Full browser automation — inspect live layouts, click flows, and capture screenshots. | Great for visual QA across mobile, tablet, and desktop viewports. |
| **[Git MCP](https://github.com/modelcontextprotocol/servers/tree/main/src/git)** *(Official)* | Read, diff, and manage local Git repositories. | Pairs with GitHub MCP for safe versioned edits. |
| **[Glide MCP](https://github.com/SrivarsanK/Glide)** | Local-first visual UI editor for React, Next.js, Vue, Svelte & Astro with 18 MCP tools and AST write-back. | Built for design engineers inspecting and editing live UI while syncing real source diffs. |

### Official & Reference Servers

Baseline servers maintained by the **[Model Context Protocol](https://github.com/modelcontextprotocol/servers)** team:
* **[Filesystem](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem)** — Scoped local directory read/write.
* **[Fetch](https://github.com/modelcontextprotocol/servers/tree/main/src/fetch)** — Clean web-to-Markdown fetching.
* **[Git](https://github.com/modelcontextprotocol/servers/tree/main/src/git)** — Local Git operations.
* **[Memory](https://github.com/modelcontextprotocol/servers/tree/main/src/memory)** — Persistent graph memory across sessions.
* **[Sequential Thinking](https://github.com/modelcontextprotocol/servers/tree/main/src/sequentialthinking)** — Structured multi-step reasoning.
* **[Time](https://github.com/modelcontextprotocol/servers/tree/main/src/time)** — Timezone scheduling and conversion.

---

## 04. Open-Source Core vs. Yuzu Cloud Roadmap

Yuzu OS follows an **open-core** model: the curated MCP stacks, directory, and core `SKILL.md` playbooks stay free and MIT-licensed forever.

| Capability | Yuzu OS Core (Open Source · Free) | Yuzu Cloud (Upcoming SaaS) |
| :--- | :--- | :--- |
| **MCP Starter Stacks (`/stacks/`)** | 4 role-based JSON configs | 1-click visual stack builder & OAuth vault |
| **Production Creative Skills (`/skills/`)** | 6 MIT-licensed `SKILL.md` modules | Custom brand-kit skill generator & team versioning |
| **Client Ops Safety (HITL)** | Markdown guardrails & checklist | WhatsApp / Slack 1-tap approval queue before sends |
| **Multi-Client Isolation** | Manual workspace folders | Isolated client workspaces with automated QA gates |

---

## 05. Best Practices (Rule of 5-6)

1. **Keep it lean (5–6 servers max):** Connecting too many MCP servers bloats your AI's context window and degrades tool accuracy.
2. **Start with your biggest bottleneck:** Automate the single repetitive task that drains the most hours first (client proposals, inbox triage, or Figma token handoff).
3. **Never hardcode API keys:** Keep secrets in local environment variables — never commit keys to public repos.
4. **Always keep a human in the loop:** Let AI read, research, and draft automatically, but always approve external client emails, posts, and file-sharing changes yourself.

---

## 06. Custom Studio Setup, Early Access & Sponsorship

* **Need a Custom AI Creative Backend Now?** Want a private Yuzu OS setup, custom Design Engineering system, brand identity, or automated studio workflow built for your team? View work at **[javeriafarhan.me](https://www.javeriafarhan.me)** or email **javeriafarhan19@gmail.com** with subject `Yuzu OS Setup`.
* **Yuzu Cloud Early Access:** Star and Watch this repo to get notified when the hosted SaaS beta opens.
* **Support Open-Source Curation:** Drop a Star, share Yuzu OS with a designer or founder, or support ongoing development via the GitHub Sponsor button.

---

## 07. Contributing & License

Contributions are welcome — whether it is a battle-tested creative MCP server, a new role config in `/stacks/`, or a sanitized `SKILL.md` playbook in `/skills/`. Read **[CONTRIBUTING.md](CONTRIBUTING.md)** before opening a PR.

Licensed under the **[MIT License](LICENSE)**.

---

<div align="center">
  <sub>Built and maintained by <a href="https://github.com/Javeriaf19">Javeria Farhan</a> · <a href="https://www.javeriafarhan.me">javeriafarhan.me</a></sub>
</div>
