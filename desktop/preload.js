const { contextBridge, ipcRenderer, webUtils } = require("electron");
const os = require("node:os");

contextBridge.exposeInMainWorld("desktopApi", {
  scanModelDirectory: () => ipcRenderer.invoke("models:scan-directory"),
  parseDocumentFile: (filePath) => ipcRenderer.invoke("documents:parse-file", filePath),
  saveImageDataUrl: (payload) => ipcRenderer.invoke("assets:save-image", payload),
  importImageFile: (sourcePath, payload) => ipcRenderer.invoke("assets:import-image-file", sourcePath, payload),
  callChatApi: (apiGroup, messages, options) => ipcRenderer.invoke("ai:chat", apiGroup, messages, options),
  writeRuntimeLog: (entry) => ipcRenderer.invoke("runtime:log", entry),
  fetchModelsForApiGroup: (apiGroup) => ipcRenderer.invoke("ai:list-models", apiGroup),
  getFilePath: (file) => webUtils.getPathForFile(file),
  openPath: (targetPath) => ipcRenderer.invoke("shell:open-path", targetPath),
  platform: process.platform,
  getSystemStatus: async () => {
    const memory = process.getSystemMemoryInfo ? process.getSystemMemoryInfo() : null;
    const processMemory = process.getProcessMemoryInfo ? await process.getProcessMemoryInfo() : null;
    return {
      platform: process.platform,
      arch: process.arch,
      cpuCount: os.cpus().length,
      totalMem: os.totalmem(),
      freeMem: os.freemem(),
      memory,
      processMemory,
      cpuUsage: process.getCPUUsage ? process.getCPUUsage() : null
    };
  }
});
