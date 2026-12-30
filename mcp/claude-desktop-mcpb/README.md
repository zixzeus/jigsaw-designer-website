# JigsawDesigner Claude Desktop Extension (`.mcpb`)

Official Anthropic Claude Desktop Extension package for connecting **Claude Desktop** to **JigsawDesigner Desktop** via a zero-dependency Node.js stdio-to-Streamable-HTTP bridge.

## Recommended One-Click Export (Non-Developers)

For the simplest setup, export a pre-configured `JigsawDesigner.mcpb` directly inside the desktop app:

1. Open **JigsawDesigner Desktop → Advanced Settings → Local MCP Server**.
2. Click **Export Claude .mcpb** and save `JigsawDesigner.mcpb`.
3. Double-click `JigsawDesigner.mcpb` to install it into **Claude Desktop**.

## Marketplace / `user_config` Package

This public distribution uses Anthropic's `.mcpb` (`manifest_version: "0.3"`) `user_config` schema with **zero embedded tokens**:

- `mcp_token`: Optional Bearer token from **JigsawDesigner → Advanced Settings → Local MCP Server**. If omitted, `server/bridge.mjs` automatically reads JigsawDesigner's local `0600` `mcp-token` file when accessible.
- `mcp_port`: Loopback port (default `38460`). When omitted or left at default, `server/bridge.mjs` also inspects JigsawDesigner's local `mcp-discovery.json` for a live PID.

## Build & Verify `.mcpb` Bundle

Requires Node.js >= 18 and `zip` / `unzip`:

```bash
cd Distributions/mcp-marketplaces/claude-desktop-mcpb
bash build.sh
```

Output archive: `dist/jigsaw-designer.mcpb` (contains `manifest.json`, `icon.png`, and `server/bridge.mjs`).

If the official `mcpb` CLI is installed, you can also validate with:

```bash
mcpb validate Distributions/mcp-marketplaces/claude-desktop-mcpb
```

## Links

- Setup Guide: https://jigsawdesigner.com/en/help/mcp-setup
- Privacy Policy: https://jigsawdesigner.com/en/privacy
- Product Homepage: https://jigsawdesigner.com
