# JigsawDesigner OpenAI Plugin Package (ChatGPT & Codex)

Official **Agent Plugins 1.0.0** package (`https://agent-plugins.org/schemas/1.0.0/plugin.schema.json`) for **OpenAI ChatGPT Desktop** and **OpenAI Codex**.

## One-Command Marketplace Install (ChatGPT Desktop & Codex CLI)

Because the repository root includes `.agents/plugins/marketplace.json`, users can add the official JigsawDesigner plugin marketplace directly:

```bash
codex plugin marketplace add zixzeus/jigsaw-designer-website
```

Non-developers can also open **JigsawDesigner → Advanced Settings → Local MCP Server** and click **Install in Codex Desktop** for zero-CLI setup.

## Official Submission Archives (`https://platform.openai.com/plugins`)

Run `./build.sh` to build two validated submission ZIP archives under `dist/` (with `plugin.json` at the ZIP root, official app icons under `assets/`, and zero secrets):

1. `dist/jigsaw-designer-openai-skills.zip` — **Immediate Public Directory Submission (`Skills only`)**:
   - Open `https://platform.openai.com/plugins` → **Create plugin** → **Skills only** → **Upload ZIP**.
   - Requires no partner allowlist; works with any verified OpenAI Platform developer/business account and pairs seamlessly with JigsawDesigner's built-in 1-click Codex MCP installer.
2. `dist/jigsaw-designer-openai-desktop-mcp.zip` — **Desktop-Only Local MCP + Skills Submission**:
   - Bundles `mcp.json` (`stdio` via `node "${PLUGIN_ROOT}/server/bridge.mjs"`, which auto-discovers JigsawDesigner's local `0600` `mcp-token` and `mcp-discovery.json` on `127.0.0.1`).
   - Per OpenAI's [Desktop-only plugins guide](https://developers.openai.com/plugins/deploy/desktop-only), upload this ZIP under **Create plugin → Skills only → Upload ZIP** once your OpenAI Platform Organization ID is allowlisted for local MCP submissions.
