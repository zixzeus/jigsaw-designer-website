#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

mkdir -p dist
SKILLS_ZIP="$SCRIPT_DIR/dist/jigsaw-designer-openai-skills.zip"
DESKTOP_MCP_ZIP="$SCRIPT_DIR/dist/jigsaw-designer-openai-desktop-mcp.zip"

node --check server/bridge.mjs

python3 - <<'PY'
import json
from pathlib import Path

manifest = json.loads(Path("plugin.json").read_text("utf-8"))
assert manifest["$schema"] == "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json"
assert manifest["name"] == "jigsaw-designer"
iface = manifest["extensions"]["com.openai"]["interface"]
assert len(iface["displayName"]) <= 30, f"displayName > 30 chars: {len(iface['displayName'])}"
assert len(iface["shortDescription"]) <= 30, f"shortDescription > 30 chars: {len(iface['shortDescription'])}"

mcp = json.loads(Path("mcp.json").read_text("utf-8"))
assert mcp["$schema"] == "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json"
assert "jigsaw-designer" in mcp["mcpServers"]
print("Manifest & MCP schema checks: OK")
PY

rm -f "$SKILLS_ZIP" "$DESKTOP_MCP_ZIP"

# 1. Standard Skills-only ZIP (eligible immediately on https://platform.openai.com/plugins -> Create plugin -> Skills only -> Upload ZIP)
zip -r -q "$SKILLS_ZIP" plugin.json skills/ assets/ -x "*.DS_Store"
unzip -t "$SKILLS_ZIP" >/dev/null

# 2. Desktop-only Local MCP + Skills ZIP (for allowlisted OpenAI organizations & local ChatGPT Desktop / Codex marketplaces)
zip -r -q "$DESKTOP_MCP_ZIP" plugin.json mcp.json server/bridge.mjs skills/ assets/ -x "*.DS_Store"
unzip -t "$DESKTOP_MCP_ZIP" >/dev/null

echo "Built OpenAI plugin packages:"
ls -lh "$SKILLS_ZIP" "$DESKTOP_MCP_ZIP"
