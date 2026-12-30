# JigsawDesigner Official MCP Marketplace Distributions

Standalone, **public-repository-ready** connector and skill submission packages for **JigsawDesigner Desktop** (`http://127.0.0.1:38460/mcp`).

This directory is designed to be mirrored or pushed directly to a separate public repository (such as `jigsaw-designer-website`) for official AI client marketplaces and skill directories.

## Security & Public-Repo Guarantees

- **Zero Secrets**: Contains **no** Bearer tokens, API keys, `.p8` keys, or machine-specific credentials. Every config uses placeholders (`${JIGSAW_MCP_TOKEN}` or `.mcpb` `user_config`) or reads JigsawDesigner's local `0600` `mcp-token` file on the user's machine.
- **Zero Personal Paths**: No user-specific home paths or developer environment paths.
- **Zero Closed-Source Engine Code**: Does **not** bundle any proprietary C++20 puzzle generation sources or prebuilt native binaries (`JigsawGenerator/`, `Libraries/`, `opencv_xcframework/`).
- **Local-Only Architecture**: All MCP requests stay strictly on loopback `127.0.0.1` against the user's locally running JigsawDesigner Desktop app.

## Included Marketplace Packages

| Package | Target Platform / Directory | Format | Guide |
| --- | --- | --- | --- |
| [`antigravity/jigsaw-designer/`](./antigravity/jigsaw-designer/) | Google Antigravity Marketplace | Antigravity Plugin (`plugin.json` + `mcp_config.json` + `SKILL.md` + `logo.webp`) | [README](./antigravity/jigsaw-designer/README.md) |
| [`cursor-skills/`](./cursor-skills/) | Cursor Marketplace & `skills.sh` | Cursor Plugin & Agent Skill (`.cursor-plugin/plugin.json` + `skills/jigsaw-designer/SKILL.md`) | [README](./cursor-skills/README.md) |
| [`openai-plugin/`](./openai-plugin/) | OpenAI ChatGPT & Codex Directory (`platform.openai.com/plugins`) | Agent Plugins 1.0.0 (`plugin.json` + `mcp.json` + `SKILL.md` + submission `.zip` bundles) | [README](./openai-plugin/README.md) |
| [`claude-desktop-mcpb/`](./claude-desktop-mcpb/) | Desktop `.mcpb` Bundle | `.mcpb` v0.3 (`manifest.json` + `user_config` + zero-dep `bridge.mjs` + `icon.png`) | [README](./claude-desktop-mcpb/README.md) |

For the step-by-step Chinese marketplace submission checklist (portals, metadata, validation commands, and review timelines), see [`SUBMISSION_GUIDE.md`](./SUBMISSION_GUIDE.md).

## Official Links

- **MCP Setup Guide (Non-Developer One-Click Flow)**: https://jigsawdesigner.com/en/help/mcp-setup
- **Privacy Policy**: https://jigsawdesigner.com/en/privacy
- **Support**: https://jigsawdesigner.com/en/support
- **Product Homepage**: https://jigsawdesigner.com
