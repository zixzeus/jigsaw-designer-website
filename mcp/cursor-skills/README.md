# JigsawDesigner Cursor Skill & `skills.sh` Package

Official Cursor Marketplace and `skills.sh` (`npx skills add`) skill package for **JigsawDesigner Desktop** (`http://127.0.0.1:38460/mcp`).

## Recommended Setup (Non-Developers)

1. Open **JigsawDesigner Desktop → Advanced Settings → Local MCP Server**.
2. Click **Install in Cursor** to add the local MCP connection via Cursor's one-click Deep Link.
3. Optionally install this skill from Cursor Marketplace or `skills.sh` so the agent follows JigsawDesigner's exact puzzle-generation, slot-template, and CAD export workflows.

## Installing via `skills.sh` CLI

Once published to a public GitHub repository (for example, `https://github.com/zixzeus/jigsaw-designer-website`), users can install the skill into Cursor, Claude Code, Codex, or Antigravity via:

```bash
npx skills add zixzeus/jigsaw-designer-website --skill jigsaw-designer
```

Or if publishing the `cursor-skills/` folder at the repository root of a dedicated skill repository:

```bash
npx skills add zixzeus/jigsawdesigner-skill
```

## Cursor Marketplace Submission

- Directory structure complies with the Agent Skills specification: `skills/jigsaw-designer/SKILL.md` with matching `name: jigsaw-designer` frontmatter.
- Zero secrets, zero private Bearer tokens, and zero closed-source native engine files are included.
- Companion MCP connection setup for Cursor is documented at https://jigsawdesigner.com/en/help/mcp-setup.

## Links

- Setup Guide: https://jigsawdesigner.com/en/help/mcp-setup
- Privacy Policy: https://jigsawdesigner.com/en/privacy
- Product Homepage: https://jigsawdesigner.com
