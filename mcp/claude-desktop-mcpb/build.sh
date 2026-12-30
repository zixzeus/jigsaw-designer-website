#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DIST_DIR="${SCRIPT_DIR}/dist"
OUT_FILE="${DIST_DIR}/jigsaw-designer.mcpb"

cd "${SCRIPT_DIR}"

echo "Checking server/bridge.mjs syntax..."
node --check server/bridge.mjs

echo "Validating manifest.json..."
node -e '
  const fs = require("node:fs");
  const m = JSON.parse(fs.readFileSync("manifest.json", "utf8"));
  if (m.manifest_version !== "0.3") throw new Error("manifest_version must be 0.3");
  if (!m.user_config?.mcp_token || !m.user_config?.mcp_port) throw new Error("missing user_config");
  if (typeof m.server?.mcp_config?.env?.JIGSAW_MCP_PORT !== "string") {
    throw new Error("JIGSAW_MCP_PORT must be a string");
  }
  if (!Array.isArray(m.privacy_policies) || !m.privacy_policies.includes("https://jigsawdesigner.com/en/privacy")) {
    throw new Error("missing privacy_policies");
  }
'

if [[ -e "server/config.json" ]]; then
  echo "ERROR: server/config.json must NOT exist in the public marketplace package." >&2
  exit 1
fi

if grep -rnE "JigsawGenerator/|opencv_xcframework|/Users/[^/]+/|Bearer [A-Za-z0-9_-]{20,}" manifest.json package.json README.md server/bridge.mjs; then
  echo "ERROR: Forbidden secret, personal path, or closed-source reference found." >&2
  exit 1
fi

rm -rf "${DIST_DIR}"
mkdir -p "${DIST_DIR}"

zip -X -r "${OUT_FILE}" manifest.json icon.png server/bridge.mjs >/dev/null

echo "Verifying archive integrity..."
unzip -t "${OUT_FILE}"
unzip -l "${OUT_FILE}"

echo "Built ${OUT_FILE}"
