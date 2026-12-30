# JigsawDesigner MCP 官方市场提交流程指南（`SUBMISSION_GUIDE.md`）

本文档说明如何将 `Distributions/mcp-marketplaces/` 下的公开包发布至独立的公开 GitHub 仓库（建议仓库名：`zixzeus/jigsaw-designer-website`），并提交至各大 AI 客户端官方插件市场与技能目录。

> **重要安全前提（公开仓库红线）**
> - 本目录**绝对禁止**包含真实 Bearer Token、本机路径（如个人用户名目录）、签名私钥或闭源 C++20 拼图引擎源码/二进制（`JigsawGenerator/`、`Libraries/`、`opencv_xcframework/`）。
> - 发布前务必在独立公开仓库中再次检查 `git diff` 与静态扫描，确保仅包含连接配置模板、零依赖 Node.js 桥接脚本、官方四色图标与工作流 Skill 文档。

---

## 一、全平台共用元数据与官方链接

提交各官方市场时统一填写以下产品资料（所有链接均已在 `jigsawdesigner.com` 上线）：

| 字段 | 推荐填写值 |
| --- | --- |
| **Plugin / Extension Name** | `jigsaw-designer` |
| **Display Name** | `JigsawDesigner` |
| **Version** | `1.6.1` |
| **Short Description** | `Control JigsawDesigner Desktop live via local MCP: create projects, draw and edit vector shapes, customize slot templates, generate C++20 interlocking jigsaw puzzles, and export SVG, DXF, PDF, and AI files.` |
| **Homepage** | `https://jigsawdesigner.com` |
| **Setup / Documentation URL** | `https://jigsawdesigner.com/en/help/mcp-setup` |
| **Privacy Policy URL** | `https://jigsawdesigner.com/en/privacy` |
| **Support URL** | `https://jigsawdesigner.com/en/support` |
| **License** | `MIT`（仅针对公开连接器与 Skill 包装层；桌面主程序版权仍归 JigsawDesigner 所有） |
| **Icon / Logo** | 复用官方四色图标（`antigravity/jigsaw-designer/assets/logo.webp` 或 `claude-desktop-mcpb/icon.png`） |
| **Transport / Endpoint** | 本地回环 Streamable HTTP `http://127.0.0.1:38460/mcp`（Bearer Token 鉴权，无云端数据上传） |

---

## 二、准备独立公开 GitHub 仓库（前置步骤）

由于主仓库 `JigsawDesigner` 包含闭源 C++20 算法，请将 `Distributions/mcp-marketplaces/` 内容同步到一个独立的公开仓库（例如 `https://github.com/zixzeus/jigsaw-designer-website`）：

1. 在本地新建或检出空公开仓库 `jigsaw-designer-website`。
2. 复制 `Distributions/mcp-marketplaces/` 下的全部文件（排除 `claude-desktop-mcpb/dist/` 临时构建产物或将其通过 GitHub Release 附件分发）。
3. 提交前执行安全检查（确保无真实 Token、无个人路径、无 C++20 源码引用）：
   ```bash
   grep -rnE "JigsawGenerator/|opencv_xcframework|/Users/[^/]+/|Bearer [A-Za-z0-9_-]{20,}" .
   ```
4. 推送至公开仓库，并为版本打 Tag（如 `v1.6.1`），方便 GitHub Release 托管 `.mcpb` 与插件 `.zip` 附件。

---

## 三、各大官方市场免费提交渠道与验证命令

### 1. Google Antigravity Marketplace（插件市场）

- **包路径**：`Distributions/mcp-marketplaces/antigravity/jigsaw-designer/`
- **包含文件**：
  - `plugin.json`（插件元数据、`logo: "assets/logo.webp"`、`suggestedPrompts`）
  - `mcp_config.json`（服务键名 `"jigsaw"`，`serverUrl: "http://127.0.0.1:38460/mcp"`，使用 `${JIGSAW_MCP_TOKEN}` 占位符并在 `variables` 中声明 `sensitive: true`）
  - `assets/logo.webp`（512×512 官方四色图标）
  - `skills/jigsaw-designer/SKILL.md`（frontmatter `name: jigsaw-designer` 与目录名一致）
  - `README.md`
- **提交入口（免费）**：
  - Google Antigravity 官方插件市场提交入口（或通过公开 GitHub 仓库 URL / 插件目录提交 PR，具体以 Antigravity **Plugins → Browse / Submit** 页面指引为准）。
  - 用户也可在 Antigravity 中直接通过公开 GitHub 仓库地址安装，或在 JigsawDesigner 桌面端 **高级设置 → 本地 MCP 服务** 点击 **一键安装到 Antigravity**。
- **本地严格校验命令（必须 0 Error、0 Warning）**：
  ```bash
  agy plugin validate Distributions/mcp-marketplaces/antigravity/jigsaw-designer --strict --json
  ```
  - 如已推送到 GitHub，也可直接验证远程分支路径：
    ```bash
    agy plugin validate https://github.com/zixzeus/jigsaw-designer-website/tree/main/mcp/antigravity/jigsaw-designer --strict --json
    ```
- **预期审核周期**：通常 **3–7 个工作日**（视官方队列而定）；注意在提交说明中注明“本插件为本地桌面伴侣（Local-Only Loopback MCP），需先启动本地 JigsawDesigner Desktop 应用并开启本地 MCP 服务”。

---

### 2. Anthropic Claude Desktop Extensions（`.mcpb` 官方扩展目录）

- **包路径**：`Distributions/mcp-marketplaces/claude-desktop-mcpb/`
- **包含文件**：
  - `manifest.json`（Anthropic `.mcpb` `manifest_version: "0.3"`，`license: "MIT"`，`privacy_policies: ["https://jigsawdesigner.com/en/privacy"]`，含 `user_config` 的 `mcp_token` 与 `mcp_port`）
  - `icon.png`（1024×1024 官方四色图标）
  - `server/bridge.mjs`（零依赖 Node.js ESM `stdio` ↔ Streamable HTTP 桥接器；支持环境变量、`server/config.json`、以及 Mac App Store 沙盒/非沙盒/KMP Desktop 4 处本地 `mcp-token` 与 `mcp-discovery.json` 双格式自动发现）
  - `package.json`、`build.sh`、`README.md`
- **提交入口（免费）**：
  - Anthropic Claude Desktop Extensions 目录提交表单 / 官方 GitHub 目录（在 Claude Desktop **Settings → Extensions → Browse extensions** 中可查看最新官方提交通道，通常对应 Anthropic 官方 Extensions 提交表单或 `modelcontextprotocol` / `anthropics` 社区索引）。
  - 同时可将 `build.sh` 生成的 `jigsaw-designer.mcpb` 上传至公开仓库的 GitHub Release，供用户下载后双击安装；非开发者用户在 JigsawDesigner 应用内点击 **导出 Claude .mcpb** 即可生成开箱即用的预配置包。
- **本地构建与校验命令**：
  ```bash
  # 1. 语法检查
  node --check Distributions/mcp-marketplaces/claude-desktop-mcpb/server/bridge.mjs

  # 2. 构建并校验 dist/jigsaw-designer.mcpb（含 manifest_version、user_config、隐私政策、无密钥检查与 unzip -t）
  bash Distributions/mcp-marketplaces/claude-desktop-mcpb/build.sh

  # 3. 若本机安装了 Anthropic 官方 mcpb CLI，可执行官方校验与打包：
  mcpb validate Distributions/mcp-marketplaces/claude-desktop-mcpb
  mcpb pack Distributions/mcp-marketplaces/claude-desktop-mcpb Distributions/mcp-marketplaces/claude-desktop-mcpb/dist/jigsaw-designer.mcpb
  ```
- **提交注意点**：
  - `.mcpb` 市场审核会重点核查**本地依赖**与**隐私政策**：`bridge.mjs` 仅使用 Node.js 内置模块（零 `node_modules` 第三方包），`manifest.json` 已声明 `privacy_policies: ["https://jigsawdesigner.com/en/privacy"]` 且仅通信 `127.0.0.1`。
- **预期审核周期**：通常 **1–2 周**（Anthropic 扩展安全审查）。

---

### 3. Cursor Marketplace & `skills.sh`（技能目录与深链接安装）

- **包路径**：`Distributions/mcp-marketplaces/cursor-skills/`
- **包含文件**：
  - `skills/jigsaw-designer/SKILL.md`（符合 Agent Skills 规范，`name: jigsaw-designer`）
  - `README.md`
- **提交入口（免费）**：
  1. **Cursor Marketplace / Plugins**：通过 Cursor 官方插件/市场提交入口（`cursor.com/marketplace` 或 Cursor 官方插件提交渠道）提交公开 GitHub 仓库的 `cursor-skills/` 目录；同时 Cursor 的 MCP 连接本身已支持应用内 **一键安装到 Cursor**（`cursor://anysphere.cursor-deeplink/mcp/install?...`）。
  2. **`skills.sh`（Vercel Agent Skills 目录）**：公开仓库上线后，任何用户运行一次以下命令即可被 `skills.sh` 收录并展示安装次数：
     ```bash
     npx skills add zixzeus/jigsaw-designer-website --skill jigsaw-designer
     ```
     也可访问 `https://skills.sh` 提交公开仓库 URL。
- **本地检查命令**：
  ```bash
  head -n 10 Distributions/mcp-marketplaces/cursor-skills/skills/jigsaw-designer/SKILL.md
  ```
  确认 YAML frontmatter 包含 `name: jigsaw-designer` 与清晰的 `description`。
- **预期审核周期**：
  - `skills.sh`：公开仓库生效后**即时 / 数分钟内**索引。
  - Cursor Marketplace：通常 **3–10 个工作日**。

---

### 4. 其他主流客户端补充说明（VS Code & OpenAI Codex）

- **VS Code（GitHub Copilot / MCP Gallery）**：
  - 应用内已集成官方 Deep Link：`vscode:mcp/install?<URL-encoded JSON>`，无需额外打包即可一键添加。
  - 如需向 VS Code 官方 MCP Registry / GitHub MCP Registry（`registry.modelcontextprotocol.io`）登记，可引用公开仓库与 `https://jigsawdesigner.com/en/help/mcp-setup` 提交 `server.json` 描述（标注本地 loopback HTTP 伴侣服务）。
- **OpenAI Codex Desktop**：
  - 桌面端已支持 **一键安装到 Codex**（自动合并写入 `~/.codex/config.toml` 并保留用户原有配置）。
  - 公开仓库 `cursor-skills/skills/jigsaw-designer/SKILL.md` 同样兼容 Codex 的 Agent Skills 规范，可在 Codex 中通过 `skills.sh` 或直接导入使用。

---

## 四、提交前最终核对清单（Checklist）

- [ ] **公开仓库隔离**：未将任何 C++20 源码、`.xcframework`、`.a`/`.so`/`.dll` 或 `mcp-token` 推入公开仓库。
- [ ] **隐私政策可访问**：确认 `https://jigsawdesigner.com/en/privacy` 与 `https://jigsawdesigner.com/en/help/mcp-setup` 返回 HTTP 200。
- [ ] **Antigravity 校验通过**：`agy plugin validate Distributions/mcp-marketplaces/antigravity/jigsaw-designer --strict --json` 退出码为 `0`（0 errors, 0 warnings）。
- [ ] **`.mcpb` 构建校验通过**：`bash Distributions/mcp-marketplaces/claude-desktop-mcpb/build.sh` 与 `unzip -t` 全部 `OK`，且包内不包含 `server/config.json`。
- [ ] **桥接脚本校验通过**：`node --check Distributions/mcp-marketplaces/claude-desktop-mcpb/server/bridge.mjs` 退出码为 `0`。
- [ ] **官方四色图标一致**：`antigravity/jigsaw-designer/assets/logo.webp` 与 `claude-desktop-mcpb/icon.png` 均来自 JigsawDesigner 官方图标，无自定义修改。
- [ ] **非开发者测试截图/录屏**：审核表单如要求演示视频，可直接使用桌面端"一键安装 → 弹窗确认配对 → 对话生成拼图"的本地录屏（注意打码或使用演示临时 Token）。
