# JigsawDesigner Antigravity Plugin

Official Google Antigravity plugin package for **JigsawDesigner Desktop** (`http://127.0.0.1:38460/mcp`).

## Recommended One-Click Setup (Non-Developers)

1. Launch **JigsawDesigner Desktop** and open **Advanced Settings → Local MCP Server**.
2. Click **Install in Antigravity**.
3. JigsawDesigner writes this plugin bundle directly to `~/.gemini/config/plugins/jigsaw-designer/` (or `%USERPROFILE%\.gemini\config\plugins\jigsaw-designer\` on Windows) with your local Bearer token pre-filled and `0600` owner-only file permissions.

For visual step-by-step instructions, see the [JigsawDesigner MCP Setup Guide](https://jigsawdesigner.com/en/help/mcp-setup).

## Template Configuration (Marketplace / Manual Install)

When installed from the Antigravity Marketplace or copied manually from this public package, `mcp_config.json` uses a template variable instead of any embedded secret:

```json
{
  "mcpServers": {
    "jigsaw": {
      "serverUrl": "http://127.0.0.1:38460/mcp",
      "headers": {
        "Authorization": "Bearer ${JIGSAW_MCP_TOKEN}"
      },
      "variables": [
        {
          "name": "JIGSAW_MCP_TOKEN",
          "description": "Local MCP Bearer token from JigsawDesigner -> Advanced Settings -> Local MCP Server",
          "required": true,
          "sensitive": true
        }
      ]
    }
  }
}
```

### Variable Reference

| Variable | Required | Sensitive | Description |
| --- | --- | --- | --- |
| `JIGSAW_MCP_TOKEN` | Yes | Yes | Copy from **JigsawDesigner → Advanced Settings → Local MCP Server** |

If JigsawDesigner binds to a fallback loopback port (`38461`–`38479`), update `serverUrl` in `~/.gemini/config/plugins/jigsaw-designer/mcp_config.json` to match the port shown in **Local MCP Server**.

## Validation

```bash
agy plugin validate Distributions/mcp-marketplaces/antigravity/jigsaw-designer --strict --json
```

## Links

- Setup Guide: https://jigsawdesigner.com/en/help/mcp-setup
- Privacy Policy: https://jigsawdesigner.com/en/privacy
- Product Homepage: https://jigsawdesigner.com
