#!/usr/bin/env node
/**
 * Zero-dependency stdio-to-Streamable-HTTP bridge for JigsawDesigner Local MCP.
 *
 * Bridges NDJSON JSON-RPC messages over stdin/stdout to the running
 * JigsawDesigner Desktop GUI server at http://127.0.0.1:<port>/mcp.
 */

import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const DEFAULT_PORT = 38460;
const REQUEST_TIMEOUT_MS = 300_000;
const TEARDOWN_TIMEOUT_MS = 1_500;
const GUI_NOT_RUNNING_MSG =
  "JigsawDesigner Desktop is not running or Local MCP is disabled. Please open JigsawDesigner and enable Local MCP in Advanced Settings -> Local MCP Server.";
const TOKEN_MISSING_MSG =
  "Local MCP Bearer token not found. Configure JIGSAW_MCP_TOKEN or open JigsawDesigner -> Advanced Settings -> Local MCP Server to copy your token.";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BUNDLED_CONFIG_PATH = path.join(__dirname, "config.json");

let activePort = null;
let activeToken = null;
let sessionId = null;
let protocolVersion = null;
let hasTornDown = false;

function isUnexpandedTemplate(value) {
  return typeof value === "string" && /\$\{[^}]+\}/.test(value);
}

function cleanString(value) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed || isUnexpandedTemplate(trimmed)) return null;
  return trimmed;
}

function parseValidPort(value) {
  if (typeof value === "number") {
    return Number.isInteger(value) && value >= 1 && value <= 65535 ? value : null;
  }
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed || isUnexpandedTemplate(trimmed)) return null;
    if (!/^\d+$/.test(trimmed)) return null;
    const parsed = Number.parseInt(trimmed, 10);
    return parsed >= 1 && parsed <= 65535 ? parsed : null;
  }
  return null;
}

function getLocalAppDataDirs() {
  const home = os.homedir();
  const dirs = [
    // Mac App Store sandboxed container
    path.join(
      home,
      "Library",
      "Containers",
      "astropavo.JigsawDesigner",
      "Data",
      "Library",
      "Application Support",
      "JigsawDesigner"
    ),
    // Unsandboxed macOS / SwiftPM
    path.join(home, "Library", "Application Support", "JigsawDesigner"),
    // KMP Desktop macOS / Linux / fallback
    path.join(home, ".jigsawdesigner"),
  ];

  // KMP Desktop Windows
  if (process.env.LOCALAPPDATA && process.env.LOCALAPPDATA.trim()) {
    dirs.push(path.join(process.env.LOCALAPPDATA.trim(), "JigsawDesigner"));
  }

  return dirs;
}

function readBundledConfig() {
  try {
    const st = fs.lstatSync(BUNDLED_CONFIG_PATH);
    if (!st.isFile() || st.isSymbolicLink()) return null;
    const raw = fs.readFileSync(BUNDLED_CONFIG_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

function readTokenFile(filePath) {
  try {
    const st = fs.lstatSync(filePath);
    if (!st.isFile() || st.isSymbolicLink()) return null;
    const text = fs.readFileSync(filePath, "utf8").trim();
    return text.length > 0 ? text : null;
  } catch {
    return null;
  }
}

function resolveToken() {
  const envToken = cleanString(process.env.JIGSAW_MCP_TOKEN);
  if (envToken) return envToken;

  const bundled = readBundledConfig();
  const bundledToken = cleanString(bundled?.token);
  if (bundledToken) return bundledToken;

  for (const dir of getLocalAppDataDirs()) {
    const token = readTokenFile(path.join(dir, "mcp-token"));
    if (token) return token;
  }

  return null;
}

function isPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return err?.code === "EPERM";
  }
}

function readLivePortFromDiscovery(filePath) {
  try {
    const st = fs.lstatSync(filePath);
    if (!st.isFile() || st.isSymbolicLink()) return null;
    const doc = JSON.parse(fs.readFileSync(filePath, "utf8"));
    if (!doc || typeof doc !== "object") return null;

    // Apple schema: { pid, port, ... }
    if (typeof doc.pid === "number" && typeof doc.port === "number") {
      const port = parseValidPort(doc.port);
      if (port && isPidAlive(doc.pid)) {
        return port;
      }
    }

    // KMP schema: { instances: { "<pid>": { pid, port, updatedAt, ... } } }
    if (doc.instances && typeof doc.instances === "object") {
      let bestPort = null;
      let bestUpdatedAt = "";
      for (const [key, entry] of Object.entries(doc.instances)) {
        if (!entry || typeof entry !== "object") continue;
        const pid =
          typeof entry.pid === "number" ? entry.pid : Number.parseInt(key, 10);
        const port = parseValidPort(entry.port);
        if (port && isPidAlive(pid)) {
          const updatedAt = typeof entry.updatedAt === "string" ? entry.updatedAt : "";
          if (bestPort === null || updatedAt >= bestUpdatedAt) {
            bestPort = port;
            bestUpdatedAt = updatedAt;
          }
        }
      }
      if (bestPort !== null) {
        return bestPort;
      }
    }
  } catch {
    return null;
  }
  return null;
}

function resolvePort() {
  const envPort = parseValidPort(process.env.JIGSAW_MCP_PORT);
  if (envPort) return envPort;

  const bundled = readBundledConfig();
  const bundledPort = parseValidPort(bundled?.port);
  if (bundledPort) return bundledPort;

  for (const dir of getLocalAppDataDirs()) {
    const livePort = readLivePortFromDiscovery(path.join(dir, "mcp-discovery.json"));
    if (livePort) return livePort;
  }

  return DEFAULT_PORT;
}

function writeStdoutLine(line) {
  if (!line) return;
  process.stdout.write(`${line}\n`);
}

function makeErrorLine(id, code, message) {
  return JSON.stringify({
    jsonrpc: "2.0",
    id: id === undefined ? null : id,
    error: { code, message },
  });
}

function compactJsonLine(rawText) {
  const trimmed = typeof rawText === "string" ? rawText.trim() : "";
  if (!trimmed) return null;
  try {
    return JSON.stringify(JSON.parse(trimmed));
  } catch {
    return trimmed.replace(/\r?\n/g, " ");
  }
}

function extractProtocolVersion(rawText) {
  try {
    const parsed = JSON.parse(rawText);
    const ver = parsed?.result?.protocolVersion;
    return typeof ver === "string" && ver.length > 0 ? ver : null;
  } catch {
    return null;
  }
}

function isJsonRpcPayload(rawText) {
  try {
    const parsed = JSON.parse(rawText);
    return Boolean(parsed && typeof parsed === "object" && "jsonrpc" in parsed);
  } catch {
    return false;
  }
}

function extractHttpDetail(rawText) {
  const trimmed = typeof rawText === "string" ? rawText.trim() : "";
  if (!trimmed) return null;
  try {
    const parsed = JSON.parse(trimmed);
    if (typeof parsed?.error === "string" && parsed.error.trim()) {
      return parsed.error.trim();
    }
    if (typeof parsed?.message === "string" && parsed.message.trim()) {
      return parsed.message.trim();
    }
  } catch {
    // Not JSON
  }
  return trimmed;
}

function extractSsePayloads(rawText) {
  const normalized = rawText.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const payloads = [];
  let dataLines = [];
  let currentEvent = null;

  const flush = () => {
    const eventName = currentEvent;
    const lines = dataLines;
    currentEvent = null;
    dataLines = [];
    if (lines.length === 0) return;
    if (eventName === "endpoint") return;
    const joined = lines.join("\n").trim();
    if (joined) payloads.push(joined);
  };

  for (const line of normalized.split("\n")) {
    if (line === "") {
      flush();
      continue;
    }
    if (line.startsWith(":")) {
      continue;
    }
    const colonIdx = line.indexOf(":");
    if (colonIdx !== -1) {
      const field = line.slice(0, colonIdx);
      let value = line.slice(colonIdx + 1);
      if (value.startsWith(" ")) value = value.slice(1);
      if (field === "event") {
        currentEvent = value;
      } else if (field === "data") {
        dataLines.push(value);
      }
    }
  }
  flush();
  return payloads;
}

function httpPostMcp(port, token, bodyText) {
  return new Promise((resolve, reject) => {
    const bodyBuffer = Buffer.from(bodyText, "utf8");
    const headers = {
      Host: `127.0.0.1:${port}`,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "Content-Length": String(bodyBuffer.byteLength),
      Accept: "application/json, text/event-stream",
    };

    if (sessionId) {
      headers["Mcp-Session-Id"] = sessionId;
    }
    if (protocolVersion) {
      headers["MCP-Protocol-Version"] = protocolVersion;
    }

    const req = http.request(
      {
        hostname: "127.0.0.1",
        port,
        path: "/mcp",
        method: "POST",
        headers,
      },
      (res) => {
        const chunks = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => {
          resolve({
            statusCode: res.statusCode ?? 0,
            headers: res.headers,
            body: Buffer.concat(chunks).toString("utf8"),
          });
        });
      }
    );

    req.setTimeout(REQUEST_TIMEOUT_MS, () => {
      req.destroy(new Error("Local MCP HTTP request timed out."));
    });
    req.on("error", reject);
    req.write(bodyBuffer);
    req.end();
  });
}

function sendDeleteSession() {
  if (!sessionId || !activePort || !activeToken) {
    return Promise.resolve();
  }

  const port = activePort;
  const token = activeToken;
  const sid = sessionId;

  return new Promise((resolve) => {
    const req = http.request(
      {
        hostname: "127.0.0.1",
        port,
        path: "/mcp",
        method: "DELETE",
        headers: {
          Host: `127.0.0.1:${port}`,
          Authorization: `Bearer ${token}`,
          "Mcp-Session-Id": sid,
        },
      },
      (res) => {
        res.resume();
        res.on("end", resolve);
      }
    );

    req.setTimeout(TEARDOWN_TIMEOUT_MS, () => {
      req.destroy();
      resolve();
    });
    req.on("error", () => resolve());
    req.end();
  });
}

async function processLine(rawLine) {
  const trimmed = rawLine.trim();
  if (!trimmed) return;

  let parsedMessage = null;
  try {
    parsedMessage = JSON.parse(trimmed);
  } catch {
    writeStdoutLine(makeErrorLine(null, -32700, "Parse error: invalid JSON-RPC input."));
    return;
  }

  const rpcId = parsedMessage && typeof parsedMessage === "object" ? parsedMessage.id : undefined;
  const isNotification =
    (rpcId === undefined || rpcId === null) &&
    Boolean(parsedMessage && typeof parsedMessage === "object" && parsedMessage.method);
  const isInitialize =
    Boolean(parsedMessage && typeof parsedMessage === "object" && parsedMessage.method === "initialize");

  if (isInitialize) {
    sessionId = null;
    protocolVersion = null;
    activePort = null;
    activeToken = null;
  }

  const port = activePort ?? resolvePort();
  const token = activeToken ?? resolveToken();
  activePort = port;
  activeToken = token;

  if (!token) {
    if (!isNotification) {
      writeStdoutLine(makeErrorLine(rpcId, -32000, TOKEN_MISSING_MSG));
    }
    return;
  }

  try {
    const response = await httpPostMcp(port, token, trimmed);

    const headerSessionId = response.headers["mcp-session-id"];
    if (typeof headerSessionId === "string" && headerSessionId.trim()) {
      sessionId = headerSessionId.trim();
    }
    const headerProtocolVersion = response.headers["mcp-protocol-version"];
    if (typeof headerProtocolVersion === "string" && headerProtocolVersion.trim()) {
      protocolVersion = headerProtocolVersion.trim();
    }

    if (response.statusCode === 202 || response.statusCode === 204) {
      return;
    }

    const contentType = String(response.headers["content-type"] ?? "").toLowerCase();
    if (contentType.includes("text/event-stream")) {
      for (const payload of extractSsePayloads(response.body)) {
        const ver = extractProtocolVersion(payload);
        if (ver) protocolVersion = ver;
        const line = compactJsonLine(payload);
        if (line) writeStdoutLine(line);
      }
      return;
    }

    if (response.statusCode === 404) {
      sessionId = null;
      protocolVersion = null;
    }

    if (response.statusCode >= 400 && !isJsonRpcPayload(response.body)) {
      if (!isNotification) {
        const detail = extractHttpDetail(response.body) || `HTTP ${response.statusCode}`;
        writeStdoutLine(
          makeErrorLine(rpcId, -32000, `HTTP ${response.statusCode}: ${detail}`)
        );
      }
      return;
    }

    const ver = extractProtocolVersion(response.body);
    if (ver) protocolVersion = ver;

    const line = compactJsonLine(response.body);
    if (line) writeStdoutLine(line);
  } catch (err) {
    activePort = null;
    activeToken = null;
    sessionId = null;
    protocolVersion = null;
    if (!isNotification) {
      const detail = err?.message ? ` (${err.message})` : "";
      writeStdoutLine(
        makeErrorLine(rpcId, -32000, `${GUI_NOT_RUNNING_MSG}${detail}`)
      );
    }
  }
}

async function teardownAndExit() {
  if (hasTornDown) return;
  hasTornDown = true;
  await sendDeleteSession();
  process.exit(0);
}

let lineQueue = Promise.resolve();

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on("line", (line) => {
  lineQueue = lineQueue.then(() => processLine(line)).catch(() => {});
});

rl.on("close", () => {
  lineQueue.finally(() => {
    void teardownAndExit();
  });
});

process.on("SIGINT", () => {
  void teardownAndExit();
});

process.on("SIGTERM", () => {
  void teardownAndExit();
});
