---
name: jigsaw-designer
description: Drive JigsawDesigner Desktop live via its embedded local MCP server (projects, canvas settings, vector shape drawing and editing, slot templates, C++20 puzzle generation, and SVG/SVGZ/DXF/PDF/AI import & export). Activate whenever the user asks to inspect, draw, edit, generate, import, or export jigsaw puzzles or vector artwork in JigsawDesigner.
---

# JigsawDesigner Desktop MCP Workflow

Use the `jigsaw-designer` MCP server (`http://127.0.0.1:38460/mcp`) to operate the running **JigsawDesigner** desktop application in real time from Cursor or compatible skill-enabled AI coding clients.

## Prerequisites & Connection

1. **Desktop App Must Be Open**: JigsawDesigner uses a GUI-embedded local Streamable-HTTP MCP server. If MCP calls fail to connect, ask the user to launch **JigsawDesigner** (Local MCP listens on `127.0.0.1:38460/mcp` by default; check **Advanced Settings → Local MCP Server** if a fallback port is active).
2. **One-Click Cursor Install**: Non-developers can open **JigsawDesigner → Advanced Settings → Local MCP Server** and click **Install in Cursor** (uses Cursor's official `cursor://anysphere.cursor-deeplink/mcp/install` deep link with the local Bearer token pre-filled).
3. **First-Connect Pairing**: On the very first handshake, JigsawDesigner presents an in-app pairing confirmation sheet (`Approve Local MCP Client?`). Once the user clicks **Always Allow Read & Canvas Edits**, subsequent sessions connect silently.
4. **Token Sync**: If the user rotates their Bearer token in **JigsawDesigner → Advanced Settings → Local MCP Server**, re-click **Install in Cursor** or update the `Authorization` header in `~/.cursor/mcp.json`.

## Core Workflow Best Practices

1. **Inspect Current State First**:
   - Read `jigsaw://project/current` (or call `get_svg_tree`) to inspect `documentRevision`, `canvasSize`, `pieceCount`, `gridSize`, `interlockingMinDist`, `interlockingMaxDist`, and `shapeCount`.
   - Pass `expectedRevision` when making sequential mutations if strict optimistic concurrency is needed.
2. **Create or Configure Canvas & Borders**:
   - Use `create_project` or `update_project_settings` to configure project name, `canvasWidth`, `canvasHeight`, `viewBox`, `gridSize`, `pieceCount`, and slot distances.
   - A puzzle requires at least one closed outer contour on the canvas (e.g., `create_shape` with `type: "rect"`, `"circle"`, `"ellipse"`, `"polygon"`, or closed `"path"`, or `import_vector_file` with `.svg`, `.svgz`, `.dxf`, or `.ai`).
   - Call `set_viewport` with `{"fitToCanvas": true}` after resizing or drawing large borders so the user sees the full artwork centered on screen.
3. **Customize Slot Templates**:
   - Call `list_slot_templates` to view built-in and custom interlocking tab shapes.
   - For smooth laser-cut rounded tabs, create a cubic-Bezier template via `create_slot_template` (e.g., `svgPath: "M 0 50 L 35 50 C 35 18, 65 18, 65 50 L 100 50"`, `width: 100`, `height: 60`) and activate it with `select_slot_template`.
4. **Generate Interlocking Puzzle (`C++20` Engine)**:
   - Call `generate_jigsaw_puzzle` (passing `pieceCount`, `gridSize`, `interlockingMinDist`, `interlockingMaxDist`, and optional `advancedEngineOptions`).
   - Every mutation goes through `CommandHistory`, so `undo` and `redo` work seamlessly from both chat and `Cmd+Z` / `Ctrl+Z` in the app.
5. **Multi-Format Vector Export (`VectorIO`)**:
   - Call `export_vector_file` with `format` in `["SVG", "DXF", "PDF", "AI"]`:
     - `DXF` outputs AutoCAD R2018 (`AC1032`) millimeter geometry preserving exact cubic `SPLINE` curves for laser cutters and CAD tools.
     - `PDF` and `AI` output high-precision vector documents (`AI` retains native vector editing streams).
   - Provide `destinationPath` to save directly to disk (user approves external path access in-app if outside already-granted sandbox permissions) or `returnInlinePayload: true` (`payloadText` for SVG, `payloadBase64` for binary/CAD formats).
