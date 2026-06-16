const { app, BrowserWindow, dialog, ipcMain, shell } = require("electron");
const path = require("path");
const fs = require("fs/promises");
const fsSync = require("fs");
const os = require("os");
const { pathToFileURL } = require("url");
const extractZip = require("extract-zip");

const portableRootDir = app.isPackaged
  ? path.join(path.dirname(app.getPath("exe")), "portable")
  : path.join(__dirname, "..", "portable");
const portableDataDir = path.join(portableRootDir, "user-data");
const portableAssetDir = path.join(portableRootDir, "user-assets", "images");
const DEFAULT_AI_TIMEOUT_MS = 180000;
const DOCUMENT_AI_TIMEOUT_MS = 600000;
app.disableHardwareAcceleration();
app.commandLine.appendSwitch("disable-gpu");
app.commandLine.appendSwitch("disable-gpu-compositing");
app.commandLine.appendSwitch("disable-features", "UseEcoQoSForBackgroundProcess");
app.setPath("userData", portableDataDir);
app.setPath("sessionData", path.join(portableDataDir, "session"));

const MODEL_EXTENSIONS = new Set([
  ".gguf",
  ".safetensors",
  ".ckpt",
  ".pt",
  ".pth",
  ".onnx",
  ".bin"
]);

process.on("uncaughtException", (error) => {
  try {
    writeRuntimeLog("fatal", String(error?.stack || error?.message || error));
  } catch {}
  console.error(error);
});

process.on("unhandledRejection", (reason) => {
  try {
    writeRuntimeLog("fatal", String(reason?.stack || reason?.message || reason));
  } catch {}
  console.error(reason);
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 1180,
    minHeight: 760,
    title: "AI-创作与世界",
    backgroundColor: "#f6f3ed",
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  });

  win.loadFile(path.join(__dirname, "..", "index.html")).catch((error) => {
    writeRuntimeLog("fatal", `loadFile failed: ${String(error?.stack || error?.message || error)}`);
    console.error(error);
  });
}

app.whenReady().then(() => {
  writeRuntimeLog("system", "AI-创作与世界后台日志已启动。关闭此命令行窗口通常会结束桌面软件。");
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

ipcMain.handle("models:scan-directory", async () => {
  const result = await dialog.showOpenDialog({
    title: "选择模型目录",
    properties: ["openDirectory"]
  });
  if (result.canceled || !result.filePaths[0]) {
    return { canceled: true, models: [] };
  }

  const directory = result.filePaths[0];
  const models = await scanModels(directory);
  return { canceled: false, directory, models };
});

ipcMain.handle("shell:open-path", async (_event, targetPath) => {
  if (!targetPath) return false;
  await shell.openPath(targetPath);
  return true;
});

ipcMain.handle("documents:parse-file", async (_event, filePath) => {
  if (!filePath) return { ok: false, error: "未获取到文件路径。" };
  try {
    const ext = path.extname(filePath).toLowerCase();
    if ([".txt", ".md", ".log", ".csv", ".json", ".html", ".htm"].includes(ext)) {
      const buffer = await fs.readFile(filePath);
      return { ok: true, text: decodeBuffer(buffer), kind: ext.slice(1) || "text" };
    }
    if (ext === ".docx") {
      return { ok: true, text: await parseDocx(filePath), kind: "docx" };
    }
    if (ext === ".epub") {
      return { ok: true, text: await parseEpub(filePath), kind: "epub" };
    }
    return { ok: false, error: `暂不支持 ${ext || "未知"} 格式。建议转为 txt、md、docx、epub、html、json、csv。` };
  } catch (error) {
    return { ok: false, error: String(error.message || error) };
  }
});

ipcMain.handle("assets:save-image", async (_event, payload = {}) => {
  const { dataUrl = "", originalName = "", kind = "image" } = payload;
  const match = String(dataUrl).match(/^data:(image\/(?:png|jpeg|jpg|webp));base64,([\s\S]+)$/i);
  if (!match) throw new Error("图片数据无效，未能保存。");

  const mime = match[1].toLowerCase();
  const ext = mime.includes("png") ? ".png" : mime.includes("webp") ? ".webp" : ".jpg";
  const safeBase = path.basename(originalName || kind).replace(/[<>:"/\\|?*\x00-\x1f]/g, "_").replace(/\.[^.]+$/, "").slice(0, 48) || kind;
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeBase}${ext}`;
  await fs.mkdir(portableAssetDir, { recursive: true });
  const filePath = path.join(portableAssetDir, fileName);
  await fs.writeFile(filePath, Buffer.from(match[2], "base64"));
  return {
    ok: true,
    path: filePath,
    url: pathToFileURL(filePath).toString()
  };
});

ipcMain.handle("ai:chat", async (_event, apiGroup, messages, options = {}) => {
  return callChatApi(apiGroup ? { ...apiGroup, _callOptions: options } : apiGroup, messages);
});

ipcMain.handle("runtime:log", async (_event, entry = {}) => {
  writeRuntimeLog(entry.kind || "renderer", entry.message || "", entry);
  return true;
});

ipcMain.handle("assets:import-image-file", async (_event, sourcePath, payload = {}) => {
  if (!sourcePath) throw new Error("未获取到图片路径。");
  const { originalName = "", kind = "image" } = payload;
  const ext = path.extname(sourcePath) || path.extname(originalName) || ".png";
  const safeBase = path.basename(originalName || sourcePath || kind).replace(/[<>:"/\\|?*\x00-\x1f]/g, "_").replace(/\.[^.]+$/, "").slice(0, 48) || kind;
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeBase}${ext}`;
  await fs.mkdir(portableAssetDir, { recursive: true });
  const filePath = path.join(portableAssetDir, fileName);
  await fs.copyFile(sourcePath, filePath);
  return {
    ok: true,
    path: filePath,
    url: pathToFileURL(filePath).toString()
  };
});

ipcMain.handle("ai:list-models", async (_event, apiGroup) => {
  return fetchModelsForApiGroup(apiGroup);
});

async function scanModels(root) {
  const found = [];
  await walk(root, found, 0);
  return found.slice(0, 500);
}

async function walk(current, found, depth) {
  if (depth > 8 || found.length >= 500) return;
  let entries = [];
  try {
    entries = await fs.readdir(current, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    const fullPath = path.join(current, entry.name);
    if (entry.isDirectory()) {
      await walk(fullPath, found, depth + 1);
    } else if (MODEL_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      found.push({
        name: entry.name,
        path: fullPath
      });
    }
  }
}

async function callChatApi(apiGroup, messages) {
  if (!apiGroup) throw new Error("未选择接口分组。");
  if (!apiGroup.model) throw new Error(`接口分组「${apiGroup.name || "未命名"}」未设置模型。`);

  const options = apiGroup._callOptions || {};
  const temperature = typeof options.temperature === "number" ? options.temperature : 0.8;
  const jsonMode = Boolean(options.jsonMode);
  const timeoutMs = Number(options.timeoutMs) || (options.task === "document-analysis" ? DOCUMENT_AI_TIMEOUT_MS : DEFAULT_AI_TIMEOUT_MS);
  const startedAt = Date.now();
  writeRuntimeLog("ai:start", `${apiGroup.name || apiGroup.type} / ${apiGroup.model}`, {
    endpoint: getChatEndpoint(apiGroup),
    timeoutMs,
    messageCount: messages?.length || 0,
    task: options.task || (jsonMode ? "json" : "chat")
  });

  try {
    if (apiGroup.type === "ollama") {
      const endpoint = getChatEndpoint(apiGroup);
      const body = {
        model: apiGroup.model,
        messages,
        stream: false,
        temperature
      };
      if (jsonMode) body.format = "json";
      const data = await postJson(endpoint, body, apiGroup.apiKey, timeoutMs);
      writeRuntimeLog("ai:done", `${apiGroup.model} completed in ${Date.now() - startedAt}ms`);
      return data.message?.content || data.response || JSON.stringify(data, null, 2);
    }

    const endpoint = getChatEndpoint(apiGroup);
    const body = {
      model: apiGroup.model,
      messages,
      temperature
    };
    if (jsonMode) body.response_format = { type: "json_object" };
    const data = await postJson(endpoint, body, apiGroup.apiKey, timeoutMs);
    writeRuntimeLog("ai:done", `${apiGroup.model} completed in ${Date.now() - startedAt}ms`);
    return data.choices?.[0]?.message?.content || data.message?.content || data.response || JSON.stringify(data, null, 2);
  } catch (error) {
    const detail = formatAiError(error, timeoutMs);
    writeRuntimeLog("ai:error", `${apiGroup.model}: ${detail}`);
    throw new Error(detail);
  }
}

function getChatEndpoint(apiGroup) {
  if (apiGroup.type === "ollama") {
    return `${getOllamaBaseUrl(apiGroup.endpoint)}/api/chat`;
  }
  const fallback = "https://api.openai.com/v1/chat/completions";
  if (!apiGroup.endpoint) return fallback;
  try {
    const url = new URL(apiGroup.endpoint);
    const path = url.pathname.replace(/\/$/, "");
    if (path.endsWith("/chat/completions")) return url.toString();
    if (path.endsWith("/v1")) {
      url.pathname = `${path}/chat/completions`;
      return url.toString();
    }
    if (apiGroup.type === "openai-compatible") {
      url.pathname = `${path}/chat/completions`;
      return url.toString();
    }
    return url.toString();
  } catch {
    return fallback;
  }
}

async function fetchModelsForApiGroup(apiGroup) {
  if (!apiGroup) return [];
  if (apiGroup.type === "ollama") {
    const base = getOllamaBaseUrl(apiGroup.endpoint);
    const data = await getJson(`${base}/api/tags`);
    return (data.models || []).map((model) => model.name).filter(Boolean);
  }

  const data = await getJson(getOpenAiModelsUrl(apiGroup.endpoint), apiGroup.apiKey);
  return (data.data || data.models || []).map((model) => model.id || model.name).filter(Boolean);
}

async function postJson(url, body, apiKey = "", timeoutMs = DEFAULT_AI_TIMEOUT_MS) {
  const response = await fetchWithTimeout(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {})
    },
    body: JSON.stringify(body)
  }, timeoutMs);
  return readJsonResponse(response);
}

async function getJson(url, apiKey = "") {
  const response = await fetchWithTimeout(url, {
    headers: {
      ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {})
    }
  });
  return readJsonResponse(response);
}

async function fetchWithTimeout(url, options, timeoutMs = DEFAULT_AI_TIMEOUT_MS) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
}

function formatAiError(error, timeoutMs) {
  if (error?.name === "AbortError" || /aborted/i.test(String(error?.message || error))) {
    return `请求超过 ${Math.round(timeoutMs / 1000)} 秒未返回，已中止。文档分析建议使用更快模型、章节模式，或减少输入文本长度。`;
  }
  return String(error?.message || error);
}

function writeRuntimeLog(kind, message, detail = {}) {
  const stamp = new Date().toLocaleString("zh-CN", { hour12: false });
  const suffix = Object.entries(detail)
    .filter(([key, value]) => !["kind", "message"].includes(key) && value !== undefined && value !== "")
    .map(([key, value]) => `${key}=${String(value).replace(/\s+/g, " ").slice(0, 240)}`)
    .join(" | ");
  const line = `[${stamp}] [${kind}] ${String(message || "").replace(/\s+/g, " ").slice(0, 600)}${suffix ? ` | ${suffix}` : ""}`;
  console.log(line);
  try {
    const runtimeDir = path.join(portableRootDir, "runtime");
    fsSync.mkdirSync(runtimeDir, { recursive: true });
    fsSync.appendFileSync(path.join(runtimeDir, "main-process.log"), `${line}${os.EOL}`, "utf8");
  } catch {}
}

async function readJsonResponse(response) {
  const text = await response.text();
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${text.slice(0, 500)}`);
  }
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`接口没有返回 JSON：${text.slice(0, 500)}`);
  }
}

function getOllamaBaseUrl(endpoint) {
  const fallback = "http://127.0.0.1:11434";
  if (!endpoint) return fallback;
  try {
    const url = new URL(endpoint);
    return `${url.protocol}//${url.host}`;
  } catch {
    return fallback;
  }
}

function getOpenAiModelsUrl(endpoint) {
  const fallback = "https://api.openai.com/v1/models";
  if (!endpoint) return fallback;
  try {
    const url = new URL(endpoint);
    if (url.pathname.includes("/chat/completions")) {
      url.pathname = url.pathname.replace(/\/chat\/completions.*$/, "/models");
    } else if (!url.pathname.endsWith("/models")) {
      url.pathname = `${url.pathname.replace(/\/$/, "")}/models`;
    }
    url.search = "";
    return url.toString();
  } catch {
    return fallback;
  }
}

function decodeBuffer(buffer) {
  if (buffer[0] === 0xef && buffer[1] === 0xbb && buffer[2] === 0xbf) {
    return buffer.subarray(3).toString("utf8");
  }
  if (buffer[0] === 0xff && buffer[1] === 0xfe) {
    return buffer.subarray(2).toString("utf16le");
  }
  const utf8 = buffer.toString("utf8");
  const bad = (utf8.match(/\uFFFD/g) || []).length;
  return bad < Math.max(3, utf8.length * 0.002) ? stripMarkupIfNeeded(utf8) : stripMarkupIfNeeded(buffer.toString("latin1"));
}

async function parseDocx(filePath) {
  const dir = await extractToTemp(filePath);
  const documentXml = await fs.readFile(path.join(dir, "word", "document.xml"), "utf8");
  return xmlToText(documentXml);
}

async function parseEpub(filePath) {
  const dir = await extractToTemp(filePath);
  const files = await listFiles(dir);
  const textFiles = files
    .filter((file) => [".xhtml", ".html", ".htm", ".xml"].includes(path.extname(file).toLowerCase()))
    .filter((file) => !file.toLowerCase().includes("toc") && !file.toLowerCase().includes("container.xml"))
    .sort();
  const parts = [];
  for (const file of textFiles.slice(0, 200)) {
    const raw = await fs.readFile(file, "utf8");
    const text = stripMarkupIfNeeded(raw).trim();
    if (text.length > 30) parts.push(text);
  }
  return parts.join("\n\n");
}

async function extractToTemp(filePath) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "ai-world-doc-"));
  await extractZip(filePath, { dir });
  return dir;
}

async function listFiles(root) {
  const out = [];
  async function walkFiles(current) {
    const entries = await fs.readdir(current, { withFileTypes: true });
    for (const entry of entries) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) await walkFiles(full);
      else out.push(full);
    }
  }
  await walkFiles(root);
  return out;
}

function xmlToText(xml) {
  return decodeEntities(xml
    .replace(/<w:p[^>]*>/g, "\n")
    .replace(/<w:tab\/>/g, "\t")
    .replace(/<[^>]+>/g, "")
    .replace(/\n{3,}/g, "\n\n"))
    .trim();
}

function stripMarkupIfNeeded(text) {
  if (!/<[a-zA-Z][\s\S]*>/.test(text)) return text;
  return decodeEntities(text
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<\/(p|div|section|article|h\d|li|br)>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/\n{3,}/g, "\n\n"));
}

function decodeEntities(text) {
  return text
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_match, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_match, code) => String.fromCharCode(parseInt(code, 16)));
}
