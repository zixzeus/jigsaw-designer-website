---
name: jigsaw-designer
description: Drive JigsawDesigner Desktop live via its embedded local MCP server (projects, canvas settings, vector shape drawing and editing, slot templates, C++20 puzzle generation, and SVG/SVGZ/DXF/PDF/AI import & export). Activate whenever the user asks to inspect, draw, edit, generate, import, or export jigsaw puzzles or vector artwork in JigsawDesigner.
---

# JigsawDesigner Desktop MCP Workflow (ChatGPT & Codex)

Use the `jigsaw-designer` local MCP server (`http://127.0.0.1:38460/mcp` or bundled `stdio` bridge) to operate the running **JigsawDesigner** desktop application in real time from ChatGPT Desktop or OpenAI Codex.

## Prerequisites & Connection

1. **Desktop App Must Be Open**: JigsawDesigner uses a GUI-embedded local Streamable-HTTP MCP server on loopback (`127.0.0.1:38460/mcp`). If MCP calls fail to connect, ask the user to open **JigsawDesigner** and confirm **Advanced Settings → Local MCP Server** is enabled.
2. **One-Click Codex & ChatGPT Desktop Setup**:
   - In **JigsawDesigner → Advanced Settings → Local MCP Server**, click **Install in Codex Desktop** to register `[mcp_servers.jigsaw-designer]` in `~/.codex/config.toml` automatically.
   - Or install the official marketplace catalog via Codex CLI:
     ```bash
     codex plugin marketplace add zixzeus/jigsaw-designer-website
     ```
3. **First-Connect Pairing**: On the first MCP handshake, JigsawDesigner shows an in-app approval dialog (`Approve Local MCP Client?`). Once the user clicks **Always Allow Read & Canvas Edits**, subsequent sessions connect silently.

## Core Workflow Best Practices

1. **Inspect Current State First**:
   - Read `jigsaw://project/current` or call `get_svg_tree` to inspect `documentRevision`, `canvasSize`, `pieceCount`, `gridSize`, `interlockingMinDist`, `interlockingMaxDist`, and `shapeCount`.
2. **Create or Configure Canvas & Borders**:
   - Call `create_project` or `update_project_settings` to configure project name, `canvasWidth`, `canvasHeight`, `viewBox`, `gridSize`, `pieceCount`, and slot distances.
   - Ensure at least one closed outer contour exists on the canvas (`create_shape` with `"rect"`, `"circle"`, `"ellipse"`, `"polygon"`, or closed `"path"`, or `import_vector_file` with `.svg`, `.svgz`, `.dxf`, or `.ai`).
   - Call `set_viewport` with `{"fitToCanvas": true}` after adding or resizing borders.
3. **Customize Slot Templates**:
   - Call `list_slot_templates` to inspect built-in and custom interlocking tab curves.
   - Create smooth laser-ready Bezier tabs with `create_slot_template` (e.g., `svgPath: "M 0 50 L 35 50 C 35 18, 65 18, 65 50 L 100 50"`, `width: 100`, `height: 60`) and activate via `select_slot_template`.
4. **Generate Interlocking Puzzle (`C++20` Engine)**:
   - Call `generate_jigsaw_puzzle` with target `pieceCount` and slot distance bounds. All edits register in `CommandHistory` so `undo` and `redo` remain synchronized with the desktop UI.
5. **Multi-Format Vector Export (`VectorIO`)**:
   - Call `export_vector_file` with `format` in `["SVG", "DXF", "PDF", "AI"]` (`DXF` outputs AutoCAD R2018 `AC1032` millimeter `SPLINE` curves for laser cutters).
