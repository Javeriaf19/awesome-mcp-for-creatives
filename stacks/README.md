# Copy-Paste MCP Starter Stacks

Ready-to-use `mcpServers` JSON configurations for Claude Desktop, Cursor, and Antigravity.

| Stack | File | Included Servers | Best For |
| :--- | :--- | :--- | :--- |
| **Brand Designer** | [`brand-designer.json`](./brand-designer.json) | Figma, Notion, Local Filesystem | UI/UX handoff, design systems, client briefs |
| **Video Editor** | [`video-editor.json`](./video-editor.json) | FFmpeg, ElevenLabs, Local Filesystem | Reels, talking-head cuts, voiceovers, renders |
| **3D & Creative Tech** | [`3d-creative-tech.json`](./3d-creative-tech.json) | Blender, Figma, Playwright | 3D scenes, web portfolios, visual QA |
| **Solo Studio OS** | [`solo-founder-agency.json`](./solo-founder-agency.json) | Notion, GitHub, Local Filesystem | Solo founders managing clients and builds |

## How to Use

1. Open the JSON file for your role above.
2. Replace `YOUR_*` placeholders with your own API keys (never commit real keys to Git).
3. Paste the `mcpServers` block into:
   - **Claude Desktop:** `claude_desktop_config.json`
   - **Cursor:** `.cursor/mcp.json`
   - **Antigravity:** Settings -> MCP Servers configuration
4. Restart your client and test with a simple read-only prompt first.
