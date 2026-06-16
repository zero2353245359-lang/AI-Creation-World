const STORE_KEY = "ai-creation-world:v1";

const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

const nowText = () => new Date().toLocaleString("zh-CN", { hour12: false });

const libraryMeta = {
  personas: {
    title: "人设库",
    singular: "人设",
    fields: [
      ["name", "名称", "text"],
      ["groupId", "分组", "group"],
      ["roleTitle", "身份定位", "text"],
      ["gender", "性别", "text"],
      ["age", "年龄", "text"],
      ["species", "种族/身份", "text"],
      ["height", "身高", "text"],
      ["build", "体型/体态", "text"],
      ["mode", "适用模式", "select", ["普通", "NSFW", "双模式"]],
      ["apiGroupId", "默认调用接口", "apiGroup"],
      ["modelOverride", "指定模型", "model"],
      ["tags", "标签", "text"],
      ["core", "核心人设", "textarea"],
      ["appearance", "外貌与声音", "textarea"],
      ["personality", "性格、欲望与禁忌", "textarea"],
      ["memory", "关键记忆", "textarea"],
      ["style", "说话风格", "textarea"],
      ["prompt", "可直接调用提示词", "textarea"],
      ["portraitPrompt", "综合提示词", "textarea"]
    ]
  },
  users: {
    title: "用户身份",
    singular: "用户身份",
    fields: [
      ["name", "名称", "text"],
      ["groupId", "分组", "group"],
      ["roleTitle", "身份定位", "text"],
      ["gender", "性别", "text"],
      ["age", "年龄", "text"],
      ["species", "种族/身份", "text"],
      ["height", "身高", "text"],
      ["build", "体型/体态", "text"],
      ["mode", "适用模式", "select", ["普通", "NSFW", "双模式"]],
      ["tags", "标签", "text"],
      ["core", "核心人设", "textarea"],
      ["appearance", "外貌与声音", "textarea"],
      ["personality", "性格、欲望与禁忌", "textarea"],
      ["memory", "关键记忆", "textarea"],
      ["style", "说话风格", "textarea"],
      ["prompt", "对话调用提示词", "textarea"],
      ["portraitPrompt", "综合提示词", "textarea"]
    ]
  },
  worlds: {
    title: "世界设定",
    singular: "世界",
    fields: [
      ["name", "名称", "text"],
      ["groupId", "分组", "group"],
      ["genre", "类型", "text"],
      ["mode", "适用模式", "select", ["普通", "NSFW", "双模式"]],
      ["era", "时代背景", "text"],
      ["techLevel", "技术/魔法等级", "text"],
      ["timeline", "时代与时间线", "textarea"],
      ["society", "社会结构", "textarea"],
      ["rules", "世界规则", "textarea"],
      ["locations", "地点与势力", "textarea"],
      ["conflicts", "核心冲突", "textarea"],
      ["aesthetic", "视觉与声音风格", "textarea"],
      ["prompt", "可直接调用提示词", "textarea"]
    ]
  },
  stories: {
    title: "故事设定",
    singular: "故事",
    fields: [
      ["name", "名称", "text"],
      ["groupId", "分组", "group"],
      ["length", "篇幅", "select", ["短线", "中线", "长线", "开放式"]],
      ["mode", "适用模式", "select", ["普通", "NSFW", "双模式"]],
      ["protagonist", "主角", "text"],
      ["antagonist", "对立面", "text"],
      ["premise", "故事前提", "textarea"],
      ["direction", "基本走向", "textarea"],
      ["beats", "关键节点", "textarea"],
      ["relationship", "人物关系变化", "textarea"],
      ["pov", "叙事视角", "text"],
      ["tone", "叙事语气", "text"],
      ["ending", "结局倾向", "text"],
      ["constraints", "边界、禁忌与风格限制", "textarea"],
      ["prompt", "可直接调用提示词", "textarea"]
    ]
  }
};

const builtInTemplates = {
  personas: [
    {
      name: "详细角色卡",
      data: {
        roleTitle: "主角 / 配角 / 反派 / 旁白",
        gender: "不限",
        age: "成年",
        species: "人类",
        height: "按设定补充",
        build: "按设定补充",
        mode: "普通",
        core: "姓名：\n年龄：\n身份：\n目标：\n弱点：\n当前处境：",
        appearance: "体态：\n服饰：\n标志物：\n声音：\n动作习惯：",
        personality: "表层性格：\n深层欲望：\n恐惧：\n道德底线：\n不可触碰事项：",
        memory: "童年经历：\n关键创伤或转折：\n秘密：\n与其他角色的历史：",
        style: "句长：\n口头禅：\n情绪表达：\n对陌生人/熟人的称呼方式：",
        prompt: "你将扮演以下角色。保持角色记忆、语气、边界和行为逻辑，不要跳出设定。\n\n【身份】\n{{roleTitle}}\n\n【性别】\n{{gender}}\n\n【年龄】\n{{age}}\n\n【种族/身份】\n{{species}}\n\n【核心】\n{{core}}\n\n【外貌与声音】\n{{appearance}}\n\n【性格】\n{{personality}}\n\n【记忆】\n{{memory}}\n\n【说话风格】\n{{style}}\n\n【综合提示词】\n{{portraitPrompt}}",
        portraitPrompt: "【中文立绘提示词】\n角色名称：\n性别：{{gender}}\n年龄：{{age}}\n种族/身份：{{species}}\n身高与体型：{{height}} / {{build}}\n核心身份：{{roleTitle}}\n外貌特征：{{appearance}}\n性格气质：{{personality}}\n服装与配饰：\n画面风格：高细节、清晰五官、稳定角色设定、适合人物立绘与插画\n构图：半身或全身，角色主体清晰，背景服务于人物，不喧宾夺主\n\n[English Portrait Prompt]\nCharacter name:\nGender: {{gender}}\nAge: {{age}}\nSpecies/Identity: {{species}}\nHeight and build: {{height}} / {{build}}\nCore role: {{roleTitle}}\nAppearance: {{appearance}}\nPersonality: {{personality}}\nOutfit and accessories:\nVisual style: highly detailed, consistent character design, suitable for portrait and illustration\nComposition: half body or full body, clean silhouette, background supports the character\n\nNegative prompt: blurry, low quality, extra limbs, bad anatomy, inconsistent face, text, watermark"
      }
    },
    {
      name: "互动聊天角色",
      data: {
        roleTitle: "可长期互动 AI 角色",
        gender: "不限",
        age: "成年",
        species: "人类",
        height: "按设定补充",
        build: "按设定补充",
        mode: "双模式",
        core: "关系定位：\n互动目标：\n主动行为：\n被动反应：",
        personality: "亲密度 0-100 的表现差异：\n吃醋/冲突/和解方式：\n幽默感：",
        style: "每次回复包含：动作、表情、台词。\n避免机械解释，优先保持沉浸感。",
        prompt: "你是一个长期互动角色。根据亲密度、上下文和用户输入推进互动。回复要有动作、表情和台词，保持自然连续。"
      }
    }
  ],
  users: [
    {
      name: "用户 {{user}} 身份卡",
      data: {
        roleTitle: "用户 / 玩家 / 叙事参与者",
        gender: "未设定",
        age: "未设定",
        species: "人类",
        height: "未设定",
        build: "未设定",
        mode: "普通",
        core: "{{user}} 的身份、目标、边界和当前状态：",
        appearance: "外貌、声音、常见动作：",
        personality: "性格倾向、偏好、雷点：",
        memory: "和聊天室角色相关的背景、关系与关键记忆：",
        style: "发言方式、称呼习惯、互动偏好：",
        prompt: "用户 {{user}} 的身份设定如下。AI 回复时需要承认这个用户身份，但不要替 {{user}} 发言。\n\n【身份】{{roleTitle}}\n【性别】{{gender}}\n【年龄】{{age}}\n【种族/身份】{{species}}\n【核心】{{core}}\n【外貌与声音】{{appearance}}\n【性格】{{personality}}\n【记忆】{{memory}}\n【说话风格】{{style}}"
      }
    }
  ],
  worlds: [
    {
      name: "完整世界观",
      data: {
        genre: "奇幻 / 科幻 / 都市 / 末世 / 悬疑",
        era: "自定义时代",
        techLevel: "按设定补充",
        timeline: "历史分期：\n当前年份：\n重大事件：",
        society: "阶层结构：\n组织体系：\n日常制度：",
        rules: "物理规则：\n社会规则：\n技术/魔法限制：\n代价机制：",
        locations: "核心地点：\n势力 A：\n势力 B：\n中立区域：",
        conflicts: "表层冲突：\n深层冲突：\n隐藏真相：",
        aesthetic: "色彩：\n建筑：\n服饰：\n声音：\n镜头感：",
        prompt: "以下是世界设定。后续创作必须遵守世界规则、历史与冲突结构。\n\n【类型】{{genre}}\n【时代】{{era}}\n【技术/魔法等级】{{techLevel}}\n【时间线】{{timeline}}\n【社会结构】{{society}}\n【规则】{{rules}}\n【地点与势力】{{locations}}\n【冲突】{{conflicts}}\n【美学】{{aesthetic}}"
      }
    }
  ],
  stories: [
    {
      name: "长线故事规划",
      data: {
        length: "长线",
        protagonist: "主角",
        antagonist: "主要对立面",
        premise: "一句话梗概：\n主角目标：\n开局事件：",
        direction: "第一幕：\n第二幕：\n第三幕：\n长期悬念：",
        beats: "第 1 节点：\n第 2 节点：\n第 3 节点：\n高潮：\n余波：",
        relationship: "初始关系：\n误解：\n信任建立：\n破裂：\n修复或终局：",
        pov: "第三人称 / 第一人称",
        tone: "沉浸 / 紧凑 / 抒情 / 轻松",
        ending: "开放式 / 圆满 / 悲剧 / 反转",
        constraints: "叙事视角：\n节奏：\n不可出现内容：\n必须保留内容：",
        prompt: "请根据以下故事设定续写或规划剧情。保持长线伏笔、人物动机和因果关系。\n\n【主角】{{protagonist}}\n【对立面】{{antagonist}}\n【前提】{{premise}}\n【走向】{{direction}}\n【节点】{{beats}}\n【关系】{{relationship}}\n【视角】{{pov}}\n【语气】{{tone}}\n【结局倾向】{{ending}}\n【限制】{{constraints}}"
      }
    }
  ]
};

const defaultState = () => ({
  mode: "normal",
  groups: {
    personas: [{ id: "default-personas", name: "默认人设" }],
    users: [{ id: "default-users", name: "默认用户身份" }],
    worlds: [{ id: "default-worlds", name: "默认世界" }],
    stories: [{ id: "default-stories", name: "默认故事" }]
  },
  personas: [],
  users: [],
  worlds: [],
  stories: [],
  selected: { personas: null, users: null, worlds: null, stories: null },
  activeGroups: { personas: "default-personas", users: "default-users", worlds: "default-worlds", stories: "default-stories" },
  apiGroups: [
    {
      id: uid(),
      name: "本地 Ollama",
      type: "ollama",
      endpoint: "http://127.0.0.1:11434/api/chat",
      model: "qwen2.5:7b",
      apiKey: ""
    }
  ],
  defaultGlobalModel: "",
  backends: {
    comfy: "http://127.0.0.1:8188",
    webui: "http://127.0.0.1:7860",
    tts: "http://127.0.0.1:5000/tts"
  },
  modelDirectories: [],
  models: [],
  modelRefreshLog: [],
  ragSettings: {
    enabled: false,
    apiGroupId: "",
    model: "",
    chunkSize: 1800,
    overlap: 180
  },
  documentProjects: [],
  documentAnalysisUseAiForBaseModes: false,
  activeDocumentProjectId: null,
  chats: [],
  activeChatId: null,
  activeUserProfileId: "",
  layoutSizes: {},
  runtimeLog: []
});

let legacyImageBacklog = [];
let state = loadState();
let editingApiId = state.apiGroups[0]?.id || null;
let runtimeState = {
  task: "空闲",
  detail: "",
  updatedAt: nowText()
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    legacyImageBacklog = collectLegacyImages(parsed);
    return normalizeState({ ...defaultState(), ...parsed });
  } catch (error) {
    console.warn(error);
    return defaultState();
  }
}

function normalizeState(nextState) {
  const fresh = defaultState();
  nextState.groups ||= {};
  Object.keys(fresh.groups).forEach((type) => {
    const fallback = fresh.groups[type][0];
    const groups = Array.isArray(nextState.groups[type]) ? nextState.groups[type] : [];
    nextState.groups[type] = groups.length
      ? groups.map((group, index) => ({
        id: group.id || `${type}-group-${index}`,
        name: group.name || fallback.name
      }))
      : [{ ...fallback }];
  });
  nextState.modelDirectories ||= [];
  nextState.models ||= [];
  nextState.modelRefreshLog ||= [];
  nextState.ragSettings ||= { enabled: false, apiGroupId: "", model: "", chunkSize: 1800, overlap: 180 };
  nextState.defaultGlobalModel ||= "";
  nextState.documentProjects ||= [];
  nextState.documentAnalysisUseAiForBaseModes = Boolean(nextState.documentAnalysisUseAiForBaseModes);
  nextState.apiGroups ||= [];
  nextState.personas ||= [];
  nextState.users ||= [];
  nextState.worlds ||= [];
  nextState.stories ||= [];
  nextState.chats ||= [];
  nextState.activeUserProfileId ||= "";
  nextState.layoutSizes ||= {};
  nextState.runtimeLog = (nextState.runtimeLog || []).filter((entry) => !looksMojibake(entry.message) && !looksMojibake(entry.task)).slice(0, 40);
  nextState.selected ||= { personas: null, users: null, worlds: null, stories: null };
  nextState.activeGroups ||= {};
  ["personas", "users", "worlds", "stories"].forEach((type) => {
    const groupIds = new Set(nextState.groups[type].map((group) => group.id));
    nextState[type].forEach((item) => {
      if (!item.groupId || !groupIds.has(item.groupId)) item.groupId = nextState.groups[type][0]?.id || "";
      if (type === "personas" || type === "users") {
        item.gender ||= "未设定";
        item.age ||= "未设定";
        item.species ||= "未设定";
        item.height ||= "未设定";
        item.build ||= "未设定";
        if (!item.portraitPrompt?.trim() || item.portraitPrompt.includes("{{")) item.portraitPrompt = buildPersonaPortraitPrompt(item);
      }
    });
    if (!groupIds.has(nextState.activeGroups[type])) nextState.activeGroups[type] = nextState.groups[type][0]?.id || "";
    if (!nextState[type].some((item) => item.id === nextState.selected[type])) nextState.selected[type] = nextState[type][0]?.id || null;
  });
  nextState.chats.forEach(ensureChatDefaults);
  return nextState;
}

function looksMojibake(value) {
  return /[�]|(鑱|涓|绋|鍙|鏂|鍒|鐜|勬||€)/.test(String(value || ""));
}

function saveState() {
  const status = document.querySelector("#saveStatus");
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(sanitizeStateForStorage(state)));
    if (status) status.textContent = `已保存：${nowText()}`;
  } catch (error) {
    if (status) status.textContent = `保存失败：${error.message || error}`;
    throw new Error(`本地保存失败，可能是图片过大。请使用较小图片或清除旧立绘/头像后再试。${error.message || error}`);
  }
}

function sanitizeStateForStorage(nextState) {
  const snapshot = JSON.parse(JSON.stringify(nextState));
  (snapshot.personas || []).forEach((persona) => {
    if (isDataImage(persona.portrait)) persona.portrait = "";
    if (isDataImage(persona.avatar)) persona.avatar = "";
  });
  return snapshot;
}

function stripLegacyImageData() {
  (state.personas || []).forEach((persona) => {
    if (isDataImage(persona.portrait)) persona.portrait = "";
    if (isDataImage(persona.avatar)) persona.avatar = "";
  });
}

function collectLegacyImages(nextState) {
  const items = [];
  (nextState?.personas || []).forEach((persona) => {
    if (isDataImage(persona?.portrait)) {
      items.push({ personaId: persona.id, field: "portrait", dataUrl: persona.portrait, name: persona.portraitName || persona.name || "portrait" });
    }
    if (isDataImage(persona?.avatar)) {
      items.push({ personaId: persona.id, field: "avatar", dataUrl: persona.avatar, name: persona.avatarName || persona.name || "avatar" });
    }
  });
  return items;
}

function isDataImage(value) {
  return typeof value === "string" && value.startsWith("data:image/");
}

function setRuntimeTask(task, detail = "", options = {}) {
  const previous = runtimeState;
  runtimeState = { task, detail, updatedAt: nowText() };
  const status = document.querySelector("#taskStatus");
  if (status) {
    status.textContent = detail ? `任务：${task} · ${detail}` : `任务：${task}`;
  }
  if (options.record !== false && (previous.task !== task || previous.detail !== detail)) {
    pushRuntimeLog("task", detail ? `${task} · ${detail}` : task);
  }
  renderRuntimeMonitor();
}

function resetRuntimeTask() {
  setRuntimeTask("空闲", "");
}

function pushRuntimeLog(kind, message) {
  const entry = { kind, message, time: nowText(), task: runtimeState.task, detail: runtimeState.detail };
  state.runtimeLog = [entry, ...(state.runtimeLog || [])].slice(0, 40);
  if (window.desktopApi?.writeRuntimeLog) {
    window.desktopApi.writeRuntimeLog(entry).catch(() => {});
  }
  saveState();
  renderRuntimeMonitor();
}

async function refreshHardwareStatus() {
  const target = document.querySelector("#hardwareStatus");
  if (!target) return;
  try {
    if (window.desktopApi?.getSystemStatus) {
      const info = await window.desktopApi.getSystemStatus();
      const totalGb = info?.totalMem ? (info.totalMem / 1024 / 1024 / 1024).toFixed(1) : "?";
      const freeGb = info?.freeMem ? (info.freeMem / 1024 / 1024 / 1024).toFixed(1) : "?";
      const cpu = info?.cpuCount || navigator.hardwareConcurrency || "?";
      target.textContent = `硬件：CPU ${cpu} 核 · 内存 ${freeGb}/${totalGb} GB · ${info?.platform || "unknown"}`;
      target.title = `平台: ${info?.platform || "unknown"}\n架构: ${info?.arch || "unknown"}\n任务: ${runtimeState.task}\n${runtimeState.detail || ""}`;
      const detail = document.querySelector("#hardwareStatusDetail");
      if (detail) detail.textContent = `CPU ${cpu} 核 · 内存 ${freeGb}/${totalGb} GB · ${info?.platform || "unknown"} · ${info?.arch || "unknown"}`;
      return;
    }
    const cpu = navigator.hardwareConcurrency || "?";
    const mem = navigator.deviceMemory ? `${navigator.deviceMemory} GB` : "未知";
    target.textContent = `硬件：CPU ${cpu} 核 · 内存 ${mem}`;
    const detail = document.querySelector("#hardwareStatusDetail");
    if (detail) detail.textContent = `CPU ${cpu} 核 · 内存 ${mem}`;
  } catch (error) {
    target.textContent = "硬件：读取失败";
    const detail = document.querySelector("#hardwareStatusDetail");
    if (detail) detail.textContent = "读取失败";
  }
}

function renderRuntimeMonitor() {
  const task = document.querySelector("#runtimeTask");
  const updated = document.querySelector("#runtimeUpdated");
  const logs = document.querySelector("#runtimeLog");
  const summary = document.querySelector("#runtimeSummary");
  if (task) task.textContent = runtimeState.task;
  if (updated) updated.textContent = runtimeState.updatedAt;
  if (summary) {
    const activeChat = currentChat();
    const doc = currentDocumentProject();
    summary.textContent = `人设 ${state.personas.length} · 用户身份 ${state.users.length} · 世界 ${state.worlds.length} · 故事 ${state.stories.length} · 会话 ${state.chats.length} · 文档 ${state.documentProjects.length} · 模型 ${state.models.length}${activeChat ? ` · 当前会话 ${activeChat.name}` : ""}${doc ? ` · 当前文档 ${doc.name}` : ""}`;
  }
  if (logs) {
    logs.innerHTML = state.runtimeLog?.length
      ? state.runtimeLog.slice(0, 12).map((entry) => `<div class="runtime-log-item"><strong>${escapeHtml(entry.time)}</strong><span>${escapeHtml(entry.kind)}</span><div>${escapeHtml(entry.message)}</div></div>`).join("")
      : `<p class="muted">暂无运行日志。</p>`;
  }
}

function ensureResizableLayout(layout, key, config) {
  if (!layout) return;
  layout.querySelectorAll(".resize-handle").forEach((handle) => handle.remove());
  layout.dataset.resizableReady = key;
  const panels = [...layout.children].filter((child) => child.classList.contains("panel"));
  if (panels.length < 2) return;
  applyLayoutColumns(layout, config.columns);
  panels.slice(0, -1).forEach((panel, index) => {
    const handle = document.createElement("div");
    handle.className = "resize-handle";
    handle.dataset.resizeHandle = `${key}:${index}`;
    handle.title = "拖动调整左右区域宽度";
    panel.after(handle);
    handle.addEventListener("pointerdown", (event) => startColumnResize(event, layout, key, index, config));
  });
}

function applyLayoutColumns(layout, columns) {
  const handles = Math.max(0, columns.length - 1);
  layout.style.gridTemplateColumns = columns.flatMap((column, index) => index < handles ? [column, "8px"] : [column]).join(" ");
}

function startColumnResize(event, layout, key, handleIndex, config) {
  event.preventDefault();
  const handle = event.currentTarget;
  handle.classList.add("dragging");
  const panels = [...layout.children].filter((child) => child.classList.contains("panel"));
  const startX = event.clientX;
  const startWidths = panels.map((panel) => panel.getBoundingClientRect().width);
  const onMove = (moveEvent) => {
    const delta = moveEvent.clientX - startX;
    const widths = [...startWidths];
    widths[handleIndex] = Math.max(config.min[handleIndex] || 220, startWidths[handleIndex] + delta);
    widths[handleIndex + 1] = Math.max(config.min[handleIndex + 1] || 320, startWidths[handleIndex + 1] - delta);
    const columns = widths.map((width) => `${Math.round(width)}px`);
    applyLayoutColumns(layout, columns);
    state.layoutSizes[key] = columns;
  };
  const onUp = () => {
    handle.classList.remove("dragging");
    saveState();
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
  };
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
}

function fillTemplate(text, data) {
  let output = String(text || "");
  for (let i = 0; i < 3; i += 1) {
    const next = output.replace(/\{\{(\w+)\}\}/g, (_, key) => data[key] || (key === "user" ? data.name || "用户" : ""));
    if (next === output) return output;
    output = next;
  }
  return output;
}

function createAsset(type, patch = {}) {
  const groupId = state.activeGroups?.[type] || state.groups[type][0]?.id || "";
  const asset = {
    id: uid(),
    name: `未命名${libraryMeta[type].singular}`,
    groupId,
    mode: "普通",
    tags: "",
    createdAt: nowText(),
    updatedAt: nowText(),
    ...patch
  };
  if (type === "personas" || type === "users") {
    asset.gender ||= "未设定";
    asset.age ||= "未设定";
    asset.species ||= "未设定";
    asset.height ||= "未设定";
    asset.build ||= "未设定";
    if (!asset.portraitPrompt?.trim() || asset.portraitPrompt.includes("{{")) {
      asset.portraitPrompt = buildPersonaPortraitPrompt(asset);
    }
  }
  state[type].push(asset);
  state.selected[type] = asset.id;
  saveState();
  renderAll();
}

function switchView(viewId) {
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === viewId);
  });
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("active", view.id === viewId);
  });
  const view = document.querySelector(`#${viewId}`);
  document.querySelector("#viewTitle").textContent = view?.dataset.title || "总览";
}

function renderLibrary(type) {
  const host = document.querySelector(`[data-library="${type}"]`);
  if (!host) return;
  host.innerHTML = "";
  const fragment = document.querySelector("#libraryTemplate").content.cloneNode(true);
  host.appendChild(fragment);
  ensureResizableLayout(host, `library:${type}`, {
    columns: state.layoutSizes?.[`library:${type}`] || ["320px", "minmax(0, 1fr)"],
    min: [260, 420]
  });

  const meta = libraryMeta[type];
  host.querySelector(".library-title").textContent = meta.title;
  const groupSelect = host.querySelector(".group-select");
  const itemList = host.querySelector(".item-list");
  const editorForm = host.querySelector(".editor-form");
  const templateRow = host.querySelector(".template-row");
  const personaTools = host.querySelector(".persona-tools");
  const groupBar = host.querySelector(".group-bar");

  state.groups[type].forEach((group) => {
    const option = new Option(group.name, group.id);
    groupSelect.add(option);
  });

  const activeGroupId = state.activeGroups[type] || state.groups[type][0]?.id || "";
  if (activeGroupId) groupSelect.value = activeGroupId;
  renderGroupBar(type, groupBar, groupSelect);
  const selectedStillVisible = state[type].some((item) => item.id === state.selected[type] && item.groupId === activeGroupId);
  const selectedId = selectedStillVisible ? state.selected[type] : state[type].find((item) => item.groupId === activeGroupId)?.id || null;
  state.selected[type] = selectedId;
  const current = state[type].find((item) => item.id === selectedId);
  if (current?.groupId && !state.activeGroups[type]) groupSelect.value = current.groupId;

  const visibleItems = state[type].filter((item) => !groupSelect.value || item.groupId === groupSelect.value);
  itemList.innerHTML = visibleItems.length ? "" : `<div class="muted">当前分组还没有${meta.singular}。</div>`;
  visibleItems.forEach((item) => {
    const button = document.createElement("button");
    button.className = `item-button ${item.id === selectedId ? "active" : ""}`;
    const avatar = type === "personas" || type === "users" ? renderPersonaAvatar(item) : "";
    button.innerHTML = `<div class="item-button-row">${avatar}<div><div class="item-title">${escapeHtml(item.name)}</div><div class="item-meta">${escapeHtml(item.tags || item.genre || item.length || "未标记")} · ${item.updatedAt || item.createdAt || ""}</div></div></div>`;
    button.addEventListener("click", () => {
      state.selected[type] = item.id;
      saveState();
      renderAll();
    });
    button.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      openAssetContextMenu(type, item.id, event.clientX, event.clientY);
    });
    itemList.appendChild(button);
  });

  builtInTemplates[type].forEach((template) => {
    const button = document.createElement("button");
    button.className = "secondary";
    button.textContent = `套用：${template.name}`;
    button.addEventListener("click", () => {
      if (!state.selected[type]) createAsset(type, { name: template.name, ...template.data });
      const target = state[type].find((item) => item.id === state.selected[type]);
      Object.assign(target, template.data, { updatedAt: nowText() });
      if (!target.name || target.name.startsWith("未命名")) target.name = template.name;
      if ((type === "personas" || type === "users") && (!target.portraitPrompt?.trim() || target.portraitPrompt.includes("{{"))) {
        target.portraitPrompt = buildPersonaPortraitPrompt(target);
      }
      saveState();
      renderAll();
    });
    templateRow.appendChild(button);
  });

  if (type === "personas" || type === "users") {
    renderPersonaTools(personaTools, current, type);
  } else if (personaTools) {
    personaTools.innerHTML = "";
  }

  if (!current) {
    editorForm.innerHTML = `<p class="muted">请选择或新增${meta.singular}。</p>`;
  } else {
    meta.fields.forEach(([key, label, kind, options]) => {
      const field = document.createElement("div");
      field.className = kind === "textarea" ? "field full" : "field";
      const fieldLabel = document.createElement("label");
      fieldLabel.textContent = label;
      field.appendChild(fieldLabel);

      let control;
      if (kind === "textarea") {
        control = document.createElement("textarea");
        control.rows = key === "prompt" || key === "portraitPrompt" ? 9 : 5;
      } else if (kind === "select") {
        control = document.createElement("select");
        options.forEach((optionText) => control.add(new Option(optionText, optionText)));
      } else if (kind === "apiGroup") {
        control = document.createElement("select");
        control.add(new Option("使用会话默认接口", ""));
        state.apiGroups.forEach((group) => control.add(new Option(`${group.name} · ${group.model || "未设模型"}`, group.id)));
      } else if (kind === "model") {
        control = document.createElement("input");
        control.setAttribute("list", "modelOptions");
        control.placeholder = "留空则使用接口分组模型";
      } else if (kind === "group") {
        control = document.createElement("select");
        state.groups[type].forEach((group) => control.add(new Option(group.name, group.id)));
      } else {
        control = document.createElement("input");
      }
      control.value = current[key] || "";
      control.dataset.key = key;
      field.appendChild(control);
      editorForm.appendChild(field);
    });
  }

  host.querySelector(".add-item").addEventListener("click", () => createAsset(type, { groupId: groupSelect.value }));
  host.querySelector(".ai-generate-item").addEventListener("click", () => generateLibrarySettingWithAi(type, host));
  host.querySelector(".add-group").addEventListener("click", () => {
    addGroup(type);
  });
  host.querySelector(".rename-group").addEventListener("click", () => renameGroup(type, groupSelect.value));
  host.querySelector(".move-group-up").addEventListener("click", () => moveGroup(type, groupSelect.value, -1));
  host.querySelector(".move-group-down").addEventListener("click", () => moveGroup(type, groupSelect.value, 1));
  host.querySelector(".delete-group").addEventListener("click", () => deleteGroup(type, groupSelect.value));
  groupSelect.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    openGroupContextMenu(type, groupSelect.value, event.clientX, event.clientY);
  });
  updateGroupActionButtons(host, type, groupSelect.value);
  groupSelect.addEventListener("change", () => {
    state.activeGroups[type] = groupSelect.value;
    const first = state[type].find((item) => item.groupId === groupSelect.value);
    state.selected[type] = first?.id || null;
    saveState();
    renderAll();
  });
  host.querySelector(".save-item").addEventListener("click", () => {
    const target = state[type].find((item) => item.id === state.selected[type]);
    if (!target) return;
    editorForm.querySelectorAll("[data-key]").forEach((control) => {
      target[control.dataset.key] = control.value;
    });
    if ((type === "personas" || type === "users") && (!target.portraitPrompt?.trim() || target.portraitPrompt.includes("{{"))) {
      target.portraitPrompt = buildPersonaPortraitPrompt(target);
    }
    target.updatedAt = nowText();
    saveState();
    renderAll();
  });
  host.querySelector(".duplicate-item").addEventListener("click", () => {
    const target = state[type].find((item) => item.id === state.selected[type]);
    if (!target) return;
    createAsset(type, { ...target, id: uid(), name: `${target.name} 副本`, createdAt: nowText(), updatedAt: nowText() });
  });
  host.querySelector(".delete-item").addEventListener("click", () => {
    if (!state.selected[type] || !confirm("确认删除当前资产？")) return;
    state[type] = state[type].filter((item) => item.id !== state.selected[type]);
    state.selected[type] = state[type][0]?.id || null;
    saveState();
    renderAll();
  });
  host.querySelector(".export-item").addEventListener("click", () => {
    const target = state[type].find((item) => item.id === state.selected[type]);
    if (target) downloadJson(`${target.name || meta.singular}.json`, target);
  });
  host.querySelector(".asset-import").addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const text = await file.text();
    try {
      const json = JSON.parse(text);
      createAsset(type, { ...json, id: uid(), createdAt: nowText(), updatedAt: nowText() });
    } catch {
      createAsset(type, {
        name: file.name.replace(/\.[^.]+$/, ""),
        groupId: groupSelect.value,
        prompt: text,
        core: type === "personas" ? text : undefined,
        rules: type === "worlds" ? text : undefined,
        premise: type === "stories" ? text : undefined
      });
    }
    event.target.value = "";
  });
}

function renderPersonaTools(host, persona, type = "personas") {
  if (!host) return;
  if (!persona) {
    host.innerHTML = `<p class="muted">请选择一个${libraryMeta[type].singular}后，可导入立绘并生成综合提示词。</p>`;
    return;
  }
  host.innerHTML = `
    <div class="persona-tools-grid">
      <div class="portrait-panel">
        <div class="avatar-preview">
          ${renderPersonaAvatar(persona)}
          <span>头像</span>
        </div>
        <div class="portrait-preview">
          ${persona.portrait ? `<img src="${escapeHtml(persona.portrait)}" alt="${escapeHtml(persona.name)} 立绘">` : `<div class="portrait-empty">未导入立绘</div>`}
        </div>
        <div class="button-row">
          <label class="file-button secondary" data-tip="导入本地图片作为此人设的立绘参考，随工作区一并保存。">
            导入立绘
            <input class="portrait-import" type="file" accept="image/*">
          </label>
          <label class="file-button secondary" data-tip="额外导入头像，用于列表和聊天中快速识别角色。">
            导入头像
            <input class="avatar-import" type="file" accept="image/*">
          </label>
          <button class="secondary crop-avatar" data-tip="从当前立绘中间截取正方形头像。">截取头像</button>
          <button class="secondary clear-portrait" data-tip="清除当前人设保存的立绘图片。">清除立绘</button>
          <button class="secondary generate-portrait-prompt" data-tip="根据当前人设字段生成中英文立绘和插画综合提示词。">生成综合提示词</button>
        </div>
      </div>
    </div>`;
  host.querySelector(".portrait-import").addEventListener("change", async (event) => {
    try {
      const file = event.target.files[0];
      if (!file) return;
      const target = state[type].find((item) => item.id === state.selected[type]);
      if (!target) return;
      const portraitDataUrl = await importImageFile(file, "portrait");
      target.portrait = portraitDataUrl;
      if (!target.avatar) {
        target.avatar = portraitDataUrl;
      }
      target.portraitName = file.name;
      target.updatedAt = nowText();
      pushRuntimeLog("asset", `立绘已导入：${file.name}`);
      saveState();
      renderAll();
    } catch (error) {
      await showConfirmDialog({ title: "导入立绘失败", message: String(error.message || error), confirmText: "知道了" });
    } finally {
      event.target.value = "";
    }
  });
  host.querySelector(".avatar-import").addEventListener("change", async (event) => {
    try {
      const file = event.target.files[0];
      if (!file) return;
      const target = state[type].find((item) => item.id === state.selected[type]);
      if (!target) return;
      target.avatar = await importImageFile(file, "avatar");
      target.avatarName = file.name;
      target.updatedAt = nowText();
      pushRuntimeLog("asset", `头像已导入：${file.name}`);
      saveState();
      renderAll();
    } catch (error) {
      await showConfirmDialog({ title: "导入头像失败", message: String(error.message || error), confirmText: "知道了" });
    } finally {
      event.target.value = "";
    }
  });
  host.querySelector(".crop-avatar").addEventListener("click", async () => {
    try {
      const target = state[type].find((item) => item.id === state.selected[type]);
      if (!target?.portrait) return;
      target.avatar = target.portrait;
      target.avatarName = target.portraitName || target.name || "portrait";
      target.updatedAt = nowText();
      pushRuntimeLog("asset", `头像已从立绘设置：${target.name}`);
      saveState();
      renderAll();
    } catch (error) {
      await showConfirmDialog({ title: "截取头像失败", message: String(error.message || error), confirmText: "知道了" });
    }
  });
  host.querySelector(".clear-portrait").addEventListener("click", () => {
    const target = state[type].find((item) => item.id === state.selected[type]);
    if (!target) return;
    delete target.portrait;
    delete target.portraitName;
    delete target.avatar;
    delete target.avatarName;
    target.updatedAt = nowText();
    saveState();
    renderAll();
  });
  host.querySelector(".generate-portrait-prompt").addEventListener("click", () => {
    const target = state[type].find((item) => item.id === state.selected[type]);
    if (!target) return;
    target.portraitPrompt = buildPersonaPortraitPrompt(target);
    target.updatedAt = nowText();
    const promptField = document.querySelector('#editorForm textarea[data-key="portraitPrompt"]');
    if (promptField) promptField.value = target.portraitPrompt;
    pushRuntimeLog("asset", `综合提示词已生成：${target.name}`);
    saveState();
    renderAll();
  });
}

function renderPersonaAvatar(persona) {
  const src = persona?.avatar || persona?.portrait || "";
  const initial = String(persona?.name || "?").trim().slice(0, 1) || "?";
  if (src) {
    return `<span class="persona-avatar"><img src="${escapeHtml(src)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='grid';"><span class="persona-avatar-fallback" style="display:none">${escapeHtml(initial)}</span></span>`;
  }
  return `<span class="persona-avatar fallback">${escapeHtml(initial)}</span>`;
}

function openAssetContextMenu(type, itemId, x, y) {
  const item = state[type].find((entry) => entry.id === itemId);
  if (!item) return;
  const moveActions = (state.groups[type] || [])
    .filter((group) => group.id !== item.groupId)
    .map((group) => ({
      label: `移动到：${group.name}`,
      run: () => moveAssetToGroup(type, itemId, group.id)
    }));
  const actions = [
    ...(moveActions.length ? moveActions : [{ label: "没有可移动的其他分组", disabled: true }]),
    { label: "复制", run: () => duplicateAsset(type, itemId) },
    { label: "导出", run: () => exportAsset(type, itemId) },
    { label: "删除", danger: true, run: () => deleteAsset(type, itemId) }
  ];
  showContextMenu(actions, x, y);
}

async function moveAssetToGroup(type, itemId, targetGroupId = "") {
  const item = state[type].find((entry) => entry.id === itemId);
  if (!item) return;
  const target = targetGroupId ? state.groups[type].find((group) => group.id === targetGroupId) : await chooseTargetGroup(type, item.groupId);
  if (!target) return;
  item.groupId = target.id;
  item.updatedAt = nowText();
  state.activeGroups[type] = target.id;
  state.selected[type] = item.id;
  saveState();
  renderAll();
}

function duplicateAsset(type, itemId) {
  const target = state[type].find((entry) => entry.id === itemId);
  if (!target) return;
  createAsset(type, { ...target, id: uid(), name: `${target.name} 副本`, createdAt: nowText(), updatedAt: nowText() });
}

function exportAsset(type, itemId) {
  const target = state[type].find((entry) => entry.id === itemId);
  if (target) downloadJson(`${target.name || libraryMeta[type].singular}.json`, target);
}

function deleteAsset(type, itemId) {
  const target = state[type].find((entry) => entry.id === itemId);
  if (!target) return;
  showConfirmDialog({
    title: "删除资产",
    message: `确认删除「${target.name}」？`,
    confirmText: "删除"
  }).then((confirmed) => {
    if (!confirmed) return;
    state[type] = state[type].filter((entry) => entry.id !== itemId);
    state.selected[type] = state[type].find((entry) => entry.groupId === state.activeGroups[type])?.id || state[type][0]?.id || null;
    saveState();
    renderAll();
  });
}

function getSettingGenerationApi() {
  const selected = document.querySelector("#documentApiSelect")?.value || "";
  const selectedApi = selected ? resolveModelSelection(selected) : null;
  if (selectedApi && !isLikelyEmbeddingModel(selectedApi.model)) return selectedApi;
  return getDocumentAnalysisApi();
}

function collectLibraryFormValues(host) {
  const values = {};
  host.querySelectorAll(".editor-form [data-key]").forEach((control) => {
    values[control.dataset.key] = control.value;
  });
  return values;
}

function summarizeAssetForAi(type, item) {
  const meta = libraryMeta[type];
  const fields = (meta.fields || [])
    .filter(([key, , kind]) => kind !== "group" && key !== "apiGroupId" && key !== "modelOverride")
    .map(([key, label]) => {
      const value = String(item[key] || "").trim();
      return value ? `${label || key}: ${value.slice(0, 220)}` : "";
    })
    .filter(Boolean)
    .slice(0, 8);
  return `${meta.singular || type}《${item.name || "未命名"}》\n${fields.join("\n")}`;
}

function buildLibraryReferencePack(selectedRefs = []) {
  const byType = new Map();
  selectedRefs.forEach((ref) => {
    if (!byType.has(ref.type)) byType.set(ref.type, []);
    byType.get(ref.type).push(ref.item);
  });
  const sections = ["personas", "users", "worlds", "stories"].map((type) => {
    const items = (byType.get(type) || [])
      .map((item) => summarizeAssetForAi(type, item))
      .join("\n\n");
    return `## ${libraryMeta[type].title || type}\n${items || "未选择引用"}`;
  });
  return sections.join("\n\n").slice(0, 22000);
}

function buildSettingSchema(type) {
  const meta = libraryMeta[type];
  const schema = {};
  meta.fields.forEach(([key, label, kind, options]) => {
    if (kind === "group" || kind === "apiGroup") return;
    schema[key] = options ? `${label}; allowed: ${options.join("/")}` : label;
  });
  return schema;
}

function normalizeGeneratedSetting(type, parsed, current = {}) {
  const source = parsed.setting || parsed.asset || parsed[type] || parsed;
  const allowed = new Set(libraryMeta[type].fields.map(([key]) => key));
  const next = {};
  Object.entries(source || {}).forEach(([key, value]) => {
    if (!allowed.has(key) || key === "groupId") return;
    if (value == null) return;
    next[key] = Array.isArray(value) ? value.join("\n") : String(value);
  });
  if (!next.name?.trim()) next.name = current.name || `AI生成${libraryMeta[type].singular}`;
  if ((type === "personas" || type === "users") && !next.portraitPrompt?.trim()) {
    next.portraitPrompt = buildPersonaPortraitPrompt({ ...current, ...next });
  }
  return next;
}

function showSettingGenerationDialog({ type, currentId = "", initialDirection = "" }) {
  return new Promise((resolve) => {
    let modal = document.querySelector("#settingAiModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "settingAiModal";
      modal.className = "modal-backdrop";
      modal.setAttribute("aria-hidden", "true");
      document.body.appendChild(modal);
    }
    modal.innerHTML = `
      <div class="modal setting-ai-modal">
        <h3>AI 生成${escapeHtml(libraryMeta[type].singular)}</h3>
        <p>填写生成方向，并从各库中多选需要引用的设定。未勾选的条目不会发送给模型。</p>
        <label>生成方向</label>
        <textarea class="setting-ai-direction" rows="7" placeholder="例如：根据选中的世界观和故事主线，生成一名长期互动的主要角色；或补全当前草稿的外貌、性格、记忆和可调用提示词。">${escapeHtml(initialDirection)}</textarea>
        <div class="setting-ai-ref-grid"></div>
        <div class="button-row modal-actions">
          <button class="secondary setting-ai-cancel">取消</button>
          <button class="primary setting-ai-confirm">生成</button>
        </div>
      </div>`;
    const refGrid = modal.querySelector(".setting-ai-ref-grid");
    ["personas", "users", "worlds", "stories"].forEach((refType) => {
      const groupOptions = (state.groups[refType] || [])
        .map((group) => `<option value="${escapeHtml(group.id)}">${escapeHtml(group.name)}</option>`)
        .join("");
      refGrid.insertAdjacentHTML("beforeend", `
        <section class="setting-ai-ref-panel" data-ref-type="${refType}">
          <div class="section-head compact-head">
            <h4>${escapeHtml(libraryMeta[refType].title)}</h4>
            <button class="ghost setting-ai-clear-ref" type="button">清空</button>
          </div>
          <select class="setting-ai-group">${groupOptions}</select>
          <div class="setting-ai-items"></div>
        </section>`);
    });

    const renderRefPanel = (panel) => {
      const refType = panel.dataset.refType;
      const groupId = panel.querySelector(".setting-ai-group").value;
      const list = panel.querySelector(".setting-ai-items");
      const items = (state[refType] || []).filter((item) => item.groupId === groupId && item.id !== currentId);
      list.innerHTML = items.length
        ? items.map((item) => `
          <label class="setting-ai-ref-item">
            <input type="checkbox" value="${escapeHtml(item.id)}">
            <span>
              <strong>${escapeHtml(item.name || "未命名")}</strong>
              <small>${escapeHtml(item.tags || item.genre || item.length || item.roleTitle || "")}</small>
            </span>
          </label>`).join("")
        : `<p class="muted">当前分组没有可引用条目。</p>`;
    };

    modal.querySelectorAll(".setting-ai-ref-panel").forEach((panel) => {
      renderRefPanel(panel);
      panel.querySelector(".setting-ai-group").addEventListener("change", () => renderRefPanel(panel));
      panel.querySelector(".setting-ai-clear-ref").addEventListener("click", () => {
        panel.querySelectorAll("input[type='checkbox']").forEach((input) => {
          input.checked = false;
        });
      });
    });

    const cleanup = (result) => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      resolve(result);
    };
    modal.querySelector(".setting-ai-cancel").addEventListener("click", () => cleanup(null), { once: true });
    modal.querySelector(".setting-ai-confirm").addEventListener("click", () => {
      const direction = modal.querySelector(".setting-ai-direction").value.trim();
      if (!direction) {
        modal.querySelector(".setting-ai-direction").focus();
        return;
      }
      const selectedRefs = [];
      modal.querySelectorAll(".setting-ai-ref-panel").forEach((panel) => {
        const refType = panel.dataset.refType;
        panel.querySelectorAll("input[type='checkbox']:checked").forEach((input) => {
          const item = state[refType].find((entry) => entry.id === input.value);
          if (item) selectedRefs.push({ type: refType, item });
        });
      });
      cleanup({ direction, selectedRefs });
    }, { once: true });
    modal.addEventListener("click", (event) => {
      if (event.target === modal) cleanup(null);
    }, { once: true });
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    setTimeout(() => modal.querySelector(".setting-ai-direction")?.focus(), 0);
  });
}

async function generateLibrarySettingWithAi(type, host) {
  const meta = libraryMeta[type];
  const api = getSettingGenerationApi();
  if (!api) {
    await showConfirmDialog({
      title: "需要可用模型",
      message: "AI 生成设定需要聊天/生成类模型。请先在接口与环境里设置 API/Ollama 模型，或设置默认全局模型。",
      confirmText: "知道了"
    });
    return;
  }
  const current = state[type].find((item) => item.id === state.selected[type]) || null;
  const draft = { ...(current || {}), ...collectLibraryFormValues(host) };
  const request = await showSettingGenerationDialog({
    type,
    currentId: current?.id || "",
    initialDirection: draft.name && !String(draft.name).includes("未命名") ? draft.name : ""
  });
  if (!request) return;
  const { direction, selectedRefs } = request;

  const schema = buildSettingSchema(type);
  const referencePack = buildLibraryReferencePack(selectedRefs);
  const prompt = `You are a structured setting generator for a Chinese AI creation desktop app.
Return strict JSON only. Do not use Markdown.
Target library: ${meta.title}
User direction: ${direction}
Current draft:
${JSON.stringify(draft, null, 2)}

Allowed output fields and meanings:
${JSON.stringify(schema, null, 2)}

Saved library references:
${referencePack}

Rules:
- Generate one complete setting for the target library only.
- Use only the selected saved references as context. If no references are selected, rely on the current draft and user direction.
- Only output keys listed in the allowed fields.
- Fill as many detailed fields as possible.
- For personas/users, include gender, age, roleTitle, appearance, personality, memory, style, prompt, and portraitPrompt.
- For worlds/stories, include a directly callable prompt.

JSON shape:
{"setting": {}}`;

  try {
    setRuntimeTask("AI生成设定", `${meta.singular} · ${api.model}`);
    const content = await callChatApi(api, [
      { role: "system", content: "Return strict JSON only. The top-level key must be setting." },
      { role: "user", content: prompt }
    ], { jsonMode: true, temperature: 0.45, task: "setting-generation", timeoutMs: 300000 });
    const parsed = await parseSettingJsonWithRepair(content, api);
    const generated = normalizeGeneratedSetting(type, parsed, draft);
    let target = current;
    if (!target) {
      target = {
        id: uid(),
        groupId: state.activeGroups?.[type] || state.groups[type][0]?.id || "",
        createdAt: nowText()
      };
      state[type].push(target);
      state.selected[type] = target.id;
    }
    Object.assign(target, generated, { updatedAt: nowText() });
    if ((type === "personas" || type === "users") && (!target.portraitPrompt?.trim() || target.portraitPrompt.includes("{{"))) {
      target.portraitPrompt = buildPersonaPortraitPrompt(target);
    }
    pushRuntimeLog("asset", `AI 已生成设定：${meta.singular}《${target.name || "未命名"}》`);
    saveState();
    renderAll();
  } catch (error) {
    pushRuntimeLog("error", `AI 生成设定失败：${error.message || error}`);
    await showConfirmDialog({
      title: "AI 生成失败",
      message: String(error.message || error),
      confirmText: "知道了"
    });
  } finally {
    resetRuntimeTask();
  }
}

async function parseSettingJsonWithRepair(content, api) {
  try {
    return parseModelJson(content);
  } catch (firstError) {
    pushRuntimeLog("asset", "AI 设定返回了非标准 JSON，正在请求模型修复格式");
    const repaired = await callChatApi(api, [
      { role: "system", content: "You are a JSON repair tool. Return one valid JSON object only. The top-level key must be setting." },
      {
        role: "user",
        content: `Repair the following content into valid JSON. Preserve the setting fields and do not add commentary. Required shape: {"setting":{}}.\n\nRaw content:\n${String(content || "").slice(0, 12000)}`
      }
    ], { jsonMode: true, temperature: 0, task: "setting-json-repair", timeoutMs: 300000 });
    try {
      return parseModelJson(repaired);
    } catch (secondError) {
      throw new Error(`${firstError.message || firstError}; setting JSON repair failed: ${secondError.message || secondError}`);
    }
  }
}

function buildPersonaPortraitPrompt(persona) {
  const data = {
    name: persona?.name || "未命名角色",
    gender: persona.gender || "未知",
    age: persona.age || "未知",
    species: persona.species || "未知",
    height: persona.height || "未知",
    build: persona.build || "未知",
    roleTitle: persona.roleTitle || persona.core || "未设定",
    appearance: persona.appearance || "未设定",
    personality: persona.personality || "未设定",
    style: persona.style || "未设定",
    core: persona.core || "未设定",
    memory: persona.memory || "未设定"
  };
  return [
    "【中文综合立绘提示词】",
    `角色名称：${data.name}`,
    `性别：${data.gender}`,
    `年龄：${data.age}`,
    `种族/身份：${data.species}`,
    `身高与体型：${data.height} / ${data.build}`,
    `核心身份：${data.roleTitle}`,
    `核心设定：${data.core}`,
    `关键记忆：${data.memory}`,
    `外貌特征：${data.appearance}`,
    `性格气质：${data.personality}`,
    `说话风格：${data.style}`,
    "服装与配饰：",
    "动作与表情：",
    "画面风格：高细节、角色一致性强、五官清晰、线条稳定、适合立绘与插画、便于后续多图复用",
    "构图：半身或全身，主体清晰，姿态自然，背景简洁但保留世界氛围",
    "镜头：正面或三分之二侧面，避免遮挡脸部与关键特征",
    "【English Portrait Prompt】",
    `Character name: ${data.name}`,
    `Gender: ${data.gender}`,
    `Age: ${data.age}`,
    `Species/Identity: ${data.species}`,
    `Height and build: ${data.height} / ${data.build}`,
    `Core role: ${data.roleTitle}`,
    `Core setting: ${data.core}`,
    `Memory: ${data.memory}`,
    `Appearance: ${data.appearance}`,
    `Personality: ${data.personality}`,
    `Speaking style: ${data.style}`,
    "Outfit and accessories:",
    "Pose and expression:",
    "Visual style: highly detailed, consistent character design, clean facial features, stable line work, suitable for portrait and illustration, faithful to the original character",
    "Composition: half body or full body, clear silhouette, natural pose, background supports the character and setting",
    "Camera: front view or three-quarter view, keep the face and signature features unobstructed",
    "",
    "Negative prompt: blurry, low quality, extra limbs, bad anatomy, inconsistent face, text, watermark, cropped face, duplicate limbs"
  ].join("\n");
}

async function fileToDataUrl(file, maxSide = 1200, quality = 0.86) {
  if (!file.type.startsWith("image/")) throw new Error("请选择图片文件。");
  if (file.size > 30 * 1024 * 1024) throw new Error("图片过大，请先压缩到 30MB 以内。");
  return new Promise((resolve, reject) => {
    const image = new Image();
    const objectUrl = URL.createObjectURL(file);
    image.onload = () => {
      try {
        const width = image.naturalWidth || image.width;
        const height = image.naturalHeight || image.height;
        const scale = Math.min(1, maxSide / Math.max(width, height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(width * scale));
        canvas.height = Math.max(1, Math.round(height * scale));
        const ctx = canvas.getContext("2d");
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((blob) => {
          if (!blob) {
            reject(new Error("图片压缩失败。"));
            return;
          }
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result || ""));
          reader.onerror = () => reject(reader.error || new Error("图片读取失败"));
          reader.readAsDataURL(blob);
        }, "image/jpeg", quality);
      } catch (error) {
        reject(error);
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("图片解析失败。"));
    };
    image.src = objectUrl;
  });
}

async function saveImageReference(dataUrl, file, kind) {
  if (window.desktopApi?.saveImageDataUrl) {
    const saved = await window.desktopApi.saveImageDataUrl({
      dataUrl,
      originalName: file?.name || `${kind}.jpg`,
      kind
    });
    if (saved?.url) return saved.url;
  }
  return dataUrl;
}

async function importImageFile(file, kind) {
  const sourcePath = window.desktopApi?.getFilePath ? window.desktopApi.getFilePath(file) : "";
  if (window.desktopApi?.importImageFile && sourcePath) {
    const saved = await window.desktopApi.importImageFile(sourcePath, {
      originalName: file?.name || `${kind}.png`,
      kind
    });
    if (saved?.url) return saved.url;
  }
  return fileToDataUrl(file, kind === "avatar" ? 512 : 1200, kind === "avatar" ? 0.88 : 0.84);
}

async function migrateLegacyImages() {
  if (!legacyImageBacklog.length || !window.desktopApi?.saveImageDataUrl) return false;
  const backlog = legacyImageBacklog.splice(0, legacyImageBacklog.length);
  let changed = false;
  for (const item of backlog) {
    const target = state.personas.find((entry) => entry.id === item.personaId);
    if (!target || !item.dataUrl) continue;
    try {
      target[item.field] = await saveImageReference(item.dataUrl, { name: item.name }, item.field);
      changed = true;
    } catch (error) {
      pushRuntimeLog("warning", `旧图片迁移失败：${error.message || error}`);
    }
  }
  return changed;
}

async function addGroup(type) {
  const defaultName = nextGroupName(type);
  const name = await showInputDialog({
    title: "新建分组",
    message: "请输入新分组名称。",
    value: defaultName,
    confirmText: "创建"
  });
  if (!name?.trim()) return;
  const group = { id: uid(), name: name.trim() };
  state.groups[type].push(group);
  state.activeGroups[type] = group.id;
  state.selected[type] = null;
  saveState();
  renderAll();
}

function nextGroupName(type) {
  const base = "新分组";
  let index = state.groups[type].length + 1;
  let name = `${base} ${index}`;
  while (state.groups[type].some((group) => group.name === name)) {
    index += 1;
    name = `${base} ${index}`;
  }
  return name;
}

function updateGroupActionButtons(host, type, groupId) {
  const groups = state.groups[type] || [];
  const index = groups.findIndex((group) => group.id === groupId);
  const hasGroup = index >= 0;
  const canDelete = groups.length > 1 && hasGroup;
  host.querySelector(".rename-group").disabled = !hasGroup;
  host.querySelector(".move-group-up").disabled = !hasGroup || index <= 0;
  host.querySelector(".move-group-down").disabled = !hasGroup || index >= groups.length - 1;
  host.querySelector(".delete-group").disabled = !canDelete;
  host.querySelector(".delete-group").title = canDelete ? "删除当前分组，资产会迁移到其他分组。" : "至少保留一个分组。";
}

function updateDocumentPersonaGroupButtons() {
  const groupId = document.querySelector("#documentPersonaGroup")?.value || "";
  const groups = state.groups.personas || [];
  const index = groups.findIndex((group) => group.id === groupId);
  const hasGroup = index >= 0;
  const canDelete = groups.length > 1 && hasGroup;
  const setDisabled = (selector, disabled) => {
    const button = document.querySelector(selector);
    if (button) button.disabled = disabled;
  };
  setDisabled("#documentRenamePersonaGroup", !hasGroup);
  setDisabled("#documentMovePersonaGroupUp", !hasGroup || index <= 0);
  setDisabled("#documentMovePersonaGroupDown", !hasGroup || index >= groups.length - 1);
  setDisabled("#documentDeletePersonaGroup", !canDelete);
}

function renderGroupBar(type, groupBar, groupSelect) {
  if (!groupBar) return;
  groupBar.innerHTML = "";
  state.groups[type].forEach((group) => {
    const button = document.createElement("button");
    button.className = `group-chip ${group.id === groupSelect.value ? "active" : ""}`;
    button.textContent = group.name;
    button.title = "左键切换分组；右键重命名、移动或删除分组。";
    button.addEventListener("click", () => {
      state.activeGroups[type] = group.id;
      const first = state[type].find((item) => item.groupId === group.id);
      state.selected[type] = first?.id || null;
      saveState();
      renderAll();
    });
    button.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      openGroupContextMenu(type, group.id, event.clientX, event.clientY);
    });
    groupBar.appendChild(button);
  });
}

function openGroupContextMenu(type, groupId, x, y) {
  const group = state.groups[type].find((item) => item.id === groupId);
  if (!group) return;
  const index = state.groups[type].findIndex((item) => item.id === groupId);
  const actions = [
    {
      label: "重命名分组",
      run: () => renameGroup(type, groupId)
    },
    {
      label: "向前移动",
      disabled: index <= 0,
      run: () => moveGroup(type, groupId, -1)
    },
    {
      label: "向后移动",
      disabled: index >= state.groups[type].length - 1,
      run: () => moveGroup(type, groupId, 1)
    },
    {
      label: "删除分组",
      danger: true,
      disabled: state.groups[type].length <= 1,
      run: () => deleteGroup(type, groupId)
    }
  ];
  showContextMenu(actions, x, y);
}

async function renameGroup(type, groupId) {
  const group = state.groups[type].find((item) => item.id === groupId);
  if (!group) return;
  const name = await showInputDialog({
    title: "重命名分组",
    message: `请输入「${group.name}」的新名称。`,
    value: group.name,
    confirmText: "保存"
  });
  if (!name || name === group.name) return;
  group.name = name.trim();
  saveState();
  renderAll();
}

function moveGroup(type, groupId, delta) {
  const groups = state.groups[type];
  const index = groups.findIndex((item) => item.id === groupId);
  const nextIndex = index + delta;
  if (index < 0 || nextIndex < 0 || nextIndex >= groups.length) return;
  const [group] = groups.splice(index, 1);
  groups.splice(nextIndex, 0, group);
  saveState();
  renderAll();
}

async function deleteGroup(type, groupId) {
  const group = state.groups[type].find((item) => item.id === groupId);
  if (!group || state.groups[type].length <= 1) return;
  const assets = state[type].filter((item) => item.groupId === groupId);
  let targetId = state.groups[type].find((item) => item.id !== groupId)?.id || "";
  if (assets.length) {
    const target = await chooseTargetGroup(type, groupId);
    if (!target) return;
    targetId = target.id;
  }
  const confirmed = await showConfirmDialog({
    title: "删除分组",
    message: `确认删除分组「${group.name}」？${assets.length ? `\n其中 ${assets.length} 条资产会移动到「${state.groups[type].find((item) => item.id === targetId)?.name || "其他分组"}」。` : ""}`,
    confirmText: "删除"
  });
  if (!confirmed) return;
  assets.forEach((item) => {
    item.groupId = targetId;
    item.updatedAt = nowText();
  });
  state.groups[type] = state.groups[type].filter((item) => item.id !== groupId);
  if (state.activeGroups[type] === groupId) state.activeGroups[type] = targetId || state.groups[type][0]?.id || "";
  saveState();
  renderAll();
}

async function chooseTargetGroup(type, excludeId) {
  const candidates = state.groups[type].filter((item) => item.id !== excludeId);
  if (!candidates.length) return null;
  if (candidates.length === 1) return candidates[0];
  const message = candidates.map((group, index) => `${index + 1}. ${group.name}`).join("\n");
  const answer = await showInputDialog({
    title: "选择迁移分组",
    message: `请选择资产迁移目标分组编号：\n${message}`,
    value: "1",
    confirmText: "继续"
  });
  if (!answer) return null;
  const index = Number(answer) - 1;
  return candidates[index] || null;
}

function showContextMenu(actions, x, y) {
  let menu = document.querySelector("#contextMenu");
  if (!menu) {
    menu = document.createElement("div");
    menu.id = "contextMenu";
    menu.className = "context-menu";
    document.body.appendChild(menu);
  }
  menu.innerHTML = "";
  actions.forEach((action) => {
    const button = document.createElement("button");
    button.textContent = action.label;
    button.disabled = Boolean(action.disabled);
    if (action.danger) button.classList.add("danger-text");
    button.addEventListener("click", () => {
      closeContextMenu();
      if (!action.disabled) action.run();
    });
    menu.appendChild(button);
  });
  menu.style.left = `${Math.min(x, window.innerWidth - 220)}px`;
  menu.style.top = `${Math.min(y, window.innerHeight - actions.length * 38 - 12)}px`;
  menu.classList.add("open");
}

function closeContextMenu() {
  document.querySelector("#contextMenu")?.classList.remove("open");
}

function showInputDialog({ title, message, value = "", confirmText = "确认" }) {
  return showAppDialog({ title, message, value, confirmText, showInput: true });
}

function showConfirmDialog({ title, message, confirmText = "确认" }) {
  return showAppDialog({ title, message, value: "", confirmText, showInput: false });
}

function showAppDialog({ title, message, value, confirmText, showInput }) {
  return new Promise((resolve) => {
    const modal = document.querySelector("#appModal");
    const titleEl = document.querySelector("#modalTitle");
    const messageEl = document.querySelector("#modalMessage");
    const input = document.querySelector("#modalInput");
    const cancel = document.querySelector("#modalCancel");
    const confirm = document.querySelector("#modalConfirm");
    titleEl.textContent = title;
    messageEl.textContent = message;
    input.value = value || "";
    input.style.display = showInput ? "block" : "none";
    confirm.textContent = confirmText;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");

    const cleanup = (result) => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      cancel.removeEventListener("click", onCancel);
      confirm.removeEventListener("click", onConfirm);
      input.removeEventListener("keydown", onKeydown);
      resolve(result);
    };
    const onCancel = () => cleanup(showInput ? "" : false);
    const onConfirm = () => cleanup(showInput ? input.value.trim() : true);
    const onKeydown = (event) => {
      if (event.key === "Enter") onConfirm();
      if (event.key === "Escape") onCancel();
    };
    cancel.addEventListener("click", onCancel);
    confirm.addEventListener("click", onConfirm);
    input.addEventListener("keydown", onKeydown);
    if (showInput) setTimeout(() => input.focus(), 0);
  });
}

function renderDashboard() {
  const metrics = [
    ["人设", state.personas.length],
    ["用户", state.users.length],
    ["世界", state.worlds.length],
    ["故事", state.stories.length],
    ["会话", state.chats.length],
    ["文档", state.documentProjects.length],
    ["模型", state.models.length]
  ];
  document.querySelector("#metrics").innerHTML = metrics
    .map(([label, value]) => `<div class="metric"><strong>${value}</strong><span>${label}</span></div>`)
    .join("");

  const recent = [...state.personas.map((item) => ({ ...item, type: "人设" })), ...state.users.map((item) => ({ ...item, type: "用户身份" })), ...state.worlds.map((item) => ({ ...item, type: "世界" })), ...state.stories.map((item) => ({ ...item, type: "故事" }))]
    .sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")))
    .slice(0, 8);
  document.querySelector("#recentItems").innerHTML = recent.length
    ? recent.map((item) => `<div class="recent-item"><div class="item-title">${escapeHtml(item.name)}</div><div class="item-meta">${item.type} · ${item.updatedAt || item.createdAt || ""}</div></div>`).join("")
    : `<p class="muted">还没有资产。可以点击“载入示例”或到各库中新增。</p>`;

  fillSelect("#composePersona", state.personas, "选择人设");
  fillSelect("#composeWorld", state.worlds, "选择世界");
  fillSelect("#composeStory", state.stories, "选择故事");
}

function renderChat() {
  if (!state.chats.length) {
    const chat = { id: uid(), name: "默认会话", roomPrompt: "", apiGroupId: "", useUserProfile: false, userProfileId: "", participantIds: [], participantSettings: {}, messages: [] };
    state.chats.push(chat);
    state.activeChatId = chat.id;
    saveState();
  }
  const chatSelect = document.querySelector("#chatSelect");
  ensureResizableLayout(document.querySelector(".chat-layout"), "chat", {
    columns: state.layoutSizes?.chat || ["320px", "minmax(0, 1fr)"],
    min: [280, 520]
  });
  ensureChatMessageResize();
  chatSelect.innerHTML = "";
  state.chats.forEach((chat) => chatSelect.add(new Option(chat.name, chat.id)));
  chatSelect.value = state.activeChatId || state.chats[0].id;
  const chat = currentChat();
  ensureChatDefaults(chat);

  fillApiSelect("#chatApiSelect");
  const chatApiSelect = document.querySelector("#chatApiSelect");
  if (chatApiSelect) chatApiSelect.value = state.apiGroups.some((group) => group.id === chat.apiGroupId) ? chat.apiGroupId : "";
  renderChatUserProfilePicker(chat);
  document.querySelector("#chatRoomPrompt").value = chat.roomPrompt || "";
  const participants = document.querySelector("#chatParticipants");
  renderChatPersonaPicker(chat);
  const joined = (chat.participantIds || []).map((id) => getById("personas", id)).filter(Boolean);
  chat.participantIds = joined.map((persona) => persona.id);
  participants.innerHTML = joined.length
    ? joined.map((persona) => renderChatParticipant(persona, chat)).join("")
    : `<p class="muted">请点击“添加”，从人设库分组中选择参与角色。</p>`;

  document.querySelector("#chatMessages").innerHTML = chat.messages.length
    ? chat.messages.map(renderMessage).join("")
    : `<div class="message system"><div class="message-head"><strong>系统</strong><span>${nowText()}</span></div><div>会话已就绪。选择参与角色后即可聊天。</div></div>`;
  document.querySelector("#chatRoomPrompt").onchange = () => {
    syncChatSetupFromUi();
    saveState();
  };
  document.querySelector("#chatApiSelect").onchange = () => {
    syncChatSetupFromUi();
    saveState();
    renderChat();
  };
  document.querySelector("#chatUseUserProfile").onchange = () => {
    syncChatSetupFromUi();
    saveState();
    renderChat();
  };
  document.querySelector("#chatUserProfileSelect").onchange = () => {
    syncChatSetupFromUi();
    saveState();
    renderChat();
  };
  participants.querySelectorAll("select, textarea").forEach((control) => {
    control.addEventListener("change", () => {
      syncChatSetupFromUi();
      saveState();
    });
  });
  participants.querySelectorAll("[data-remove-participant]").forEach((button) => {
    button.addEventListener("click", () => {
      removeChatParticipant(button.dataset.removeParticipant);
    });
  });
  document.querySelector("#chatPersonaGroupSelect").onchange = () => renderChat();
}

function ensureChatMessageResize() {
  const messages = document.querySelector("#chatMessages");
  const handle = document.querySelector("#chatHeightHandle");
  const panel = document.querySelector(".chat-panel");
  if (!messages || !handle || !panel || handle.dataset.ready) return;
  handle.dataset.ready = "true";
  if (state.layoutSizes?.chatMessagesHeight) {
    messages.style.flex = `0 0 ${state.layoutSizes.chatMessagesHeight}px`;
  }
  handle.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    handle.classList.add("dragging");
    const startY = event.clientY;
    const startHeight = messages.getBoundingClientRect().height;
    const onMove = (moveEvent) => {
      const panelHeight = panel.getBoundingClientRect().height;
      const nextHeight = Math.max(180, Math.min(panelHeight - 160, startHeight + moveEvent.clientY - startY));
      messages.style.flex = `0 0 ${Math.round(nextHeight)}px`;
      state.layoutSizes.chatMessagesHeight = Math.round(nextHeight);
    };
    const onUp = () => {
      handle.classList.remove("dragging");
      saveState();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  });
}

function addChatParticipant(personaId) {
  const chat = syncChatSetupFromUi() || currentChat();
  if (!chat || !personaId) return;
  ensureChatDefaults(chat);
  if (!chat.participantIds.includes(personaId)) chat.participantIds.push(personaId);
  saveState();
  renderChat();
}

function removeChatParticipant(personaId) {
  const chat = syncChatSetupFromUi() || currentChat();
  if (!chat || !personaId) return;
  ensureChatDefaults(chat);
  chat.participantIds = chat.participantIds.filter((id) => id !== personaId);
  saveState();
  renderChat();
}

function renderChatPersonaPicker(chat) {
  const groupSelect = document.querySelector("#chatPersonaGroupSelect");
  const personaSelect = document.querySelector("#chatPersonaAddSelect");
  if (!groupSelect || !personaSelect) return;
  const previousGroup = groupSelect.value || state.groups.personas[0]?.id || "";
  groupSelect.innerHTML = "";
  state.groups.personas.forEach((group) => groupSelect.add(new Option(group.name, group.id)));
  groupSelect.value = state.groups.personas.some((group) => group.id === previousGroup) ? previousGroup : state.groups.personas[0]?.id || "";

  const joinedIds = new Set(chat.participantIds || []);
  const candidates = state.personas.filter((persona) => persona.groupId === groupSelect.value && !joinedIds.has(persona.id));
  personaSelect.innerHTML = "";
  if (candidates.length) {
    candidates.forEach((persona) => personaSelect.add(new Option(persona.name, persona.id)));
    personaSelect.disabled = false;
  } else {
    personaSelect.add(new Option(state.personas.length ? "当前分组没有可添加的人设" : "请先在人设库中创建角色", ""));
    personaSelect.disabled = true;
  }
  const addButton = document.querySelector("#addChatPersona");
  if (addButton) addButton.disabled = personaSelect.disabled || !personaSelect.value;
}

function renderChatUserProfilePicker(chat) {
  const toggle = document.querySelector("#chatUseUserProfile");
  const select = document.querySelector("#chatUserProfileSelect");
  if (!toggle || !select) return;
  toggle.checked = Boolean(chat.useUserProfile);
  select.innerHTML = "";
  select.add(new Option("不使用用户身份", ""));
  state.users.forEach((user) => select.add(new Option(`用户身份 · ${user.name}`, `user:${user.id}`)));
  state.personas.forEach((persona) => select.add(new Option(`人设身份 · ${persona.name}`, `persona:${persona.id}`)));
  const chosen = chat.userProfileId || state.activeUserProfileId || "";
  select.value = [...select.options].some((option) => option.value === chosen) ? chosen : "";
  select.disabled = !toggle.checked;
}

function ensureChatDefaults(chat) {
  chat.roomPrompt ||= "";
  chat.apiGroupId ||= "";
  chat.useUserProfile ||= false;
  chat.userProfileId ||= "";
  chat.participantIds ||= [];
  chat.participantSettings ||= {};
}

function renderChatParticipant(persona, chat) {
  const setting = chat.participantSettings?.[persona.id] || {};
  const api = resolvePersonaApi(persona, state.apiGroups.find((group) => group.id === document.querySelector("#chatApiSelect").value), setting);
  const source = api ? `${api.name} / ${api.model || "未设模型"}` : "未绑定接口";
  return `<article class="participant-card" data-participant="${persona.id}">
    <header>
      <span class="participant-name">${renderPersonaAvatar(persona)}<span>${escapeHtml(persona.name)}</span></span>
      <button class="ghost remove-participant" data-remove-participant="${persona.id}" data-tip="从当前会话移除此角色，不会删除人设。">移除</button>
    </header>
    <div class="participant-source"><span class="pill" title="${escapeHtml(source)}">${escapeHtml(source)}</span></div>
    <div class="participant-config">
      <div class="form-grid">
        <select data-participant-api>
          <option value="">使用人设/会话默认接口</option>
          ${state.apiGroups.map((group) => `<option value="${group.id}" ${setting.apiGroupId === group.id ? "selected" : ""}>${escapeHtml(group.name)} · ${escapeHtml(group.model || "未设模型")}</option>`).join("")}
        </select>
        <input data-participant-model list="modelOptions" value="${escapeHtml(setting.model || "")}" placeholder="指定此角色模型，可留空">
      </div>
      <textarea data-participant-prompt rows="3" placeholder="此角色在本聊天室的额外设定，可留空。">${escapeHtml(setting.extraPrompt || "")}</textarea>
    </div>
  </article>`;
}

function resolveChatUserProfile(chat) {
  if (!chat?.useUserProfile || !chat.userProfileId) return null;
  const [source, id] = chat.userProfileId.split(":");
  const collection = source === "persona" ? state.personas : state.users;
  const profile = collection.find((item) => item.id === id);
  return profile ? { ...profile, source } : null;
}

function renderMessage(message) {
  const speaker = getMessageSpeaker(message);
  const avatar = speaker ? renderPersonaAvatar(speaker) : renderPersonaAvatar({ name: message.name || message.role || "消息" });
  return `<div class="message ${message.role || ""}">
    <div class="message-head">
      <span class="message-speaker">${avatar}<strong>${escapeHtml(message.name || message.role || "消息")}</strong></span>
      <span>${escapeHtml(message.time || "")}</span>
    </div>
    <div>${escapeHtml(message.content).replace(/\n/g, "<br>")}</div>
  </div>`;
}

function getMessageSpeaker(message) {
  if (message.speakerType === "persona" || message.role === "assistant") {
    return state.personas.find((item) => item.id === message.speakerId) || state.personas.find((item) => item.name === message.name);
  }
  if (message.speakerType === "userProfile") {
    return state.users.find((item) => item.id === message.speakerId) || state.personas.find((item) => item.id === message.speakerId);
  }
  return null;
}

function currentChat() {
  return state.chats.find((chat) => chat.id === state.activeChatId) || state.chats[0];
}

function syncChatSetupFromUi() {
  const chat = currentChat();
  if (!chat) return null;
  ensureChatDefaults(chat);
  chat.roomPrompt = document.querySelector("#chatRoomPrompt")?.value || "";
  chat.apiGroupId = document.querySelector("#chatApiSelect")?.value || "";
  chat.useUserProfile = Boolean(document.querySelector("#chatUseUserProfile")?.checked);
  chat.userProfileId = document.querySelector("#chatUserProfileSelect")?.value || "";
  if (chat.userProfileId) state.activeUserProfileId = chat.userProfileId;
  chat.participantIds = [...document.querySelectorAll("#chatParticipants [data-participant]")].map((card) => card.dataset.participant);
  chat.participantSettings = chat.participantSettings || {};
  document.querySelectorAll("[data-participant]").forEach((card) => {
    const personaId = card.dataset.participant;
    chat.participantSettings[personaId] = {
      apiGroupId: card.querySelector("[data-participant-api]")?.value || "",
      model: card.querySelector("[data-participant-model]")?.value.trim() || "",
      extraPrompt: card.querySelector("[data-participant-prompt]")?.value.trim() || ""
    };
  });
  return chat;
}

function currentDocumentProject() {
  return state.documentProjects.find((project) => project.id === state.activeDocumentProjectId) || state.documentProjects[0] || null;
}

function normalizeDocumentMode(mode) {
  return ["quick", "chapter", "refine", "deep"].includes(mode) ? mode : "quick";
}

function modeUsesChapters(mode) {
  return mode === "chapter" || mode === "deep";
}

function modeCallsAi(mode) {
  return mode === "refine" || mode === "deep";
}

function modeCanOptionallyCallAi(mode) {
  return mode === "quick" || mode === "chapter";
}

function documentModeLabel(mode) {
  return {
    quick: "快速模式",
    chapter: "章节模式",
    refine: "精炼模式",
    deep: "深度模式"
  }[normalizeDocumentMode(mode)] || "快速模式";
}

function renderDocuments() {
  ensureResizableLayout(document.querySelector(".document-layout"), "documents", {
    columns: state.layoutSizes?.documents || ["320px", "minmax(0, 1.2fr)", "minmax(360px, 0.8fr)"],
    min: [280, 420, 360]
  });
  const projectSelect = document.querySelector("#documentProjectSelect");
  const projectList = document.querySelector("#documentProjectList");
  const novel = document.querySelector("#novelAnalysis");
  const chapters = document.querySelector("#chapterAnalysis");
  const characters = document.querySelector("#extractedCharacters");
  const status = document.querySelector("#documentStatus");
  const groupSelect = document.querySelector("#documentPersonaGroup");
  const groupBar = document.querySelector("#documentPersonaGroupBar");
  const preview = document.querySelector("#documentContentPreview");
  if (!projectSelect || !projectList || !novel || !chapters || !characters || !status || !groupSelect || !preview) return;

  projectSelect.innerHTML = "";
  if (!state.documentProjects.length) {
    projectSelect.add(new Option("尚未导入文档", ""));
  } else {
    state.documentProjects.forEach((project) => projectSelect.add(new Option(project.name, project.id)));
  }
  const project = currentDocumentProject();
  if (project) {
    state.activeDocumentProjectId = project.id;
    projectSelect.value = project.id;
  }

  fillDocumentModelSelect("#documentApiSelect");
  const preferredDocModel = project?.analysisModelKey || getDefaultDocumentModelKey();
  const documentModelSelect = document.querySelector("#documentApiSelect");
  documentModelSelect.value = preferredDocModel;
  if (documentModelSelect.selectedOptions[0]?.disabled) {
    documentModelSelect.value = getDefaultDocumentModelKey();
  }
  if (documentModelSelect.selectedOptions[0]?.disabled) {
    documentModelSelect.value = "";
  }
  document.querySelector("#documentMode").value = normalizeDocumentMode(project?.mode || "quick");
  const baseAiToggle = document.querySelector("#documentUseAiForBaseModes");
  if (baseAiToggle) {
    baseAiToggle.checked = Boolean(project?.useAiForBaseModes ?? state.documentAnalysisUseAiForBaseModes);
  }
  document.querySelector("#documentUseRag").checked = project?.rag?.enabled ?? state.ragSettings.enabled;

  groupSelect.innerHTML = "";
  state.groups.personas.forEach((group) => groupSelect.add(new Option(group.name, group.id)));
  groupSelect.value = state.activeGroups.personas || state.groups.personas[0]?.id || "";
  groupSelect.onchange = () => {
    state.activeGroups.personas = groupSelect.value;
    saveState();
    renderDocuments();
  };
  groupSelect.oncontextmenu = (event) => {
    event.preventDefault();
    openGroupContextMenu("personas", groupSelect.value, event.clientX, event.clientY);
  };
  renderGroupBar("personas", groupBar, groupSelect);
  updateDocumentPersonaGroupButtons();

  projectList.innerHTML = state.documentProjects.length
    ? state.documentProjects.map((item) => `<button class="item-button ${item.id === state.activeDocumentProjectId ? "active" : ""}" data-doc="${item.id}"><div class="item-title">${escapeHtml(item.name)}</div><div class="item-meta">${escapeHtml(documentModeLabel(item.mode || "quick"))} · ${escapeHtml(item.updatedAt || item.createdAt || "")}</div></button>`).join("")
    : `<p class="muted">导入文档后会在这里形成分析项目。</p>`;
  projectList.querySelectorAll("[data-doc]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeDocumentProjectId = button.dataset.doc;
      saveState();
      renderDocuments();
    });
  });

  if (!project) {
    status.textContent = "等待导入文档";
    novel.innerHTML = `<p class="muted">导入文档后，可以选择快速、章节、精炼或深度模式进行小说分析与人物提炼。</p>`;
    chapters.innerHTML = "";
    characters.innerHTML = "";
    preview.textContent = "";
    return;
  }

  status.textContent = `${project.fileName || "文档"} · ${project.charCount || 0} 字 · ${project.updatedAt || project.createdAt}`;
  const analysis = project.analysis || {};
  novel.innerHTML = [
    analysis.summary ? analysisCard("全书摘要", analysis.summary, buildAnalysisDetail("summary", analysis, project)) : analysisCard("全书摘要", "尚未分析。"),
    analysis.conflicts ? analysisCard("主要冲突", analysis.conflicts, buildAnalysisDetail("conflicts", analysis, project)) : "",
    analysis.style ? analysisCard("叙事风格", analysis.style, buildAnalysisDetail("style", analysis, project)) : "",
    analysis.world ? analysisCard("世界与场景", analysis.world, buildAnalysisDetail("world", analysis, project)) : "",
    analysis.storyMemory ? analysisCard("故事记忆", analysis.storyMemory, buildAnalysisDetail("storyMemory", analysis, project)) : "",
    analysis.rag ? analysisCard("RAG 记录", analysis.rag, buildAnalysisDetail("rag", analysis, project)) : "",
    analysis.aiMemo ? analysisCard("模型补充", analysis.aiMemo, buildAnalysisDetail("aiMemo", analysis, project)) : ""
  ].filter(Boolean).join("");

  chapters.innerHTML = project.chapters?.length
    ? project.chapters.map((chapter) => `<div class="chapter-item"><div class="item-title">${escapeHtml(chapter.title)}</div><div class="item-meta">${chapter.length} 字 · ${escapeHtml((chapter.characters || []).join("、") || "未识别角色")}</div><p>${escapeHtml(chapter.summary)}</p></div>`).join("")
    : `<p class="muted">快速/精炼模式只保留核心摘要；章节/深度模式会在这里显示章节和层级拆解。</p>`;

  characters.innerHTML = project.characters?.length
    ? project.characters.map((character) => renderExtractedCharacter(character, project)).join("")
    : `<p class="muted">尚未提炼出角色候选。短文本可用快速模式；中短篇可用章节模式；中长篇建议用精炼或深度模式。</p>`;
  preview.textContent = project.text || "";
  characters.querySelectorAll("[data-save-character]").forEach((button) => {
    button.addEventListener("click", () => saveExtractedCharacter(button.dataset.saveCharacter));
  });
}

function analysisCard(title, body, detail = "") {
  const text = String(body || "");
  const short = summarizeForCard(text, title);
  const full = String(detail || text || "");
  return `<div class="analysis-card">
    <details>
      <summary>${escapeHtml(title)}：${escapeHtml(short)}</summary>
      <div class="analysis-detail">${escapeHtml(full).replace(/\n/g, "<br>")}</div>
    </details>
  </div>`;
}

function summarizeForCard(text, title = "") {
  const cleaned = String(text || "")
    .replace(/\s+/g, " ")
    .replace(/^(全书摘要|主要冲突|叙事风格|世界与场景|故事记忆|模型补充|RAG 记录)[：:]\s*/, "")
    .trim();
  if (!cleaned) return "暂无内容";
  const sentence = cleaned.split(/[。！？!?；;]/).find((part) => part.trim().length >= 6)?.trim() || cleaned;
  const max = title === "故事记忆" ? 42 : 54;
  return sentence.length > max ? `${sentence.slice(0, max)}...` : sentence;
}

function buildAnalysisDetail(kind, analysis, project) {
  const chapters = project.chapters || [];
  const characters = project.characters || [];
  const characterLine = characters.length
    ? characters.slice(0, 12).map((item) => `${item.name}：${item.profile || item.roleTitle || "待补充"}`).join("\n")
    : "暂无可靠角色候选。";
  const chapterLine = chapters.length
    ? chapters.slice(0, 12).map((chapter) => `${chapter.title}：${chapter.summary || "未生成摘要"}`).join("\n")
    : "快速模式未生成章节拆解；切换章节模式可获得更细记录。";
  const base = {
    summary: [
      "【核心概括】",
      analysis.summary || "未生成。",
      "",
      "【主线/阶段】",
      chapterLine,
      "",
      "【关键人物】",
      characterLine
    ],
    conflicts: [
      "【冲突概览】",
      analysis.conflicts || "未生成。",
      "",
      "【涉及人物】",
      characterLine,
      "",
      "【章节证据】",
      chapterLine
    ],
    style: [
      "【叙事风格】",
      analysis.style || "未生成。",
      "",
      "【可观察特征】",
      "视角、节奏、气氛、语言密度、动作/心理描写比例可在后续深度分析中继续细分。",
      "",
      "【原文对照提示】",
      "可在下方文档内容对照中核查语气和描写方式。"
    ],
    world: [
      "【世界与场景简述】",
      analysis.world || "未生成。",
      "",
      "【可保存为世界设定的详细内容】",
      analysis.worldDetail || "当前模型未返回更深世界观字段；后续可使用章节模式或更长上下文模型补充地点、组织、规则、风险和时代背景。",
      "",
      "【相关人物】",
      characterLine
    ],
    storyMemory: [
      "【故事记忆】",
      analysis.storyMemory || "未生成。",
      "",
      "【章节索引】",
      chapterLine,
      "",
      "【后续调用建议】",
      "保存为故事记忆后，可用于续写、多人聊天和角色关系保持。"
    ],
    rag: [
      "【RAG 配置记录】",
      analysis.rag || "未启用。",
      "",
      "【说明】",
      "第一阶段记录 RAG 配置；深度检索索引会在后续阶段扩展。"
    ],
    aiMemo: [
      "【模型补充】",
      analysis.aiMemo || analysis.memo || "无。",
      "",
      "【项目状态】",
      `${project.name} · ${documentModeLabel(project.mode || "quick")} · ${project.charCount || 0} 字`
    ]
  };
  return (base[kind] || [analysis[kind] || ""]).join("\n");
}

function renderExtractedCharacter(character, project) {
  const saved = character.savedPersonaId ? `<span class="pill">已保存</span>` : "";
  return `<article class="character-card">
    <div class="section-head">
      <h4>${escapeHtml(character.name)} ${saved}</h4>
      <button class="secondary" data-save-character="${character.id}" ${character.savedPersonaId ? "disabled" : ""}>保存为人设</button>
    </div>
    <p class="item-meta">出现 ${character.count} 次 · 章节：${escapeHtml((character.chapters || []).join("、") || "未记录")} · 可信度 ${character.confidence}%</p>
    <p class="item-meta">性别：${escapeHtml(character.gender || "未知")} · 年龄：${escapeHtml(character.age || "未知")} · 身份：${escapeHtml(character.roleTitle || character.species || "未知")}</p>
    <p><strong>人物提炼：</strong>${escapeHtml(character.profile)}</p>
    <p><strong>外貌设定：</strong>${escapeHtml(character.appearance || "待补充")}</p>
    <p><strong>说话/行动风格：</strong>${escapeHtml(character.style)}</p>
    <p><strong>证据：</strong>${escapeHtml((character.evidence || []).slice(0, 2).join(" / "))}</p>
    <p class="item-meta">来源：${escapeHtml(project.name)}</p>
  </article>`;
}

async function importDocumentProject(event) {
  const file = event.target.files[0];
  if (!file) return;
  const text = await readImportedDocument(file);
  const clean = cleanNovelText(text);
  const project = {
    id: uid(),
    name: file.name.replace(/\.[^.]+$/, ""),
    fileName: file.name,
    text: clean,
    charCount: clean.length,
    mode: "quick",
    rag: { ...state.ragSettings },
    analysis: null,
    chapters: [],
    characters: [],
    createdAt: nowText(),
    updatedAt: nowText()
  };
  state.documentProjects.unshift(project);
  state.activeDocumentProjectId = project.id;
  saveState();
  renderAll();
  event.target.value = "";
}

async function readImportedDocument(file) {
  const ext = file.name.split(".").pop()?.toLowerCase() || "";
  if (["docx", "epub"].includes(ext) && window.desktopApi?.parseDocumentFile && window.desktopApi?.getFilePath) {
    const filePath = window.desktopApi.getFilePath(file);
    const parsed = await window.desktopApi.parseDocumentFile(filePath);
    if (!parsed.ok) throw new Error(parsed.error || "文档解析失败。");
    return parsed.text || "";
  }
  if (["html", "htm"].includes(ext)) {
    return stripHtml(await decodeTextFile(file));
  }
  if (ext === "json") {
    const raw = await decodeTextFile(file);
    try {
      return JSON.stringify(JSON.parse(raw), null, 2);
    } catch {
      return raw;
    }
  }
  return decodeTextFile(file);
}

function stripHtml(text) {
  return String(text || "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<\/(p|div|section|article|h\d|li|br)>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/\n{3,}/g, "\n\n");
}

async function decodeTextFile(file) {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  if (bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
    return new TextDecoder("utf-8").decode(bytes.slice(3));
  }
  if (bytes[0] === 0xff && bytes[1] === 0xfe) {
    return new TextDecoder("utf-16le").decode(bytes.slice(2));
  }
  if (bytes[0] === 0xfe && bytes[1] === 0xff) {
    return new TextDecoder("utf-16be").decode(bytes.slice(2));
  }
  const utf8 = new TextDecoder("utf-8", { fatal: false }).decode(bytes);
  const badUtf8 = (utf8.match(/\uFFFD/g) || []).length;
  if (badUtf8 < Math.max(3, utf8.length * 0.002)) return utf8;
  for (const encoding of ["gb18030", "gbk"]) {
    try {
      return new TextDecoder(encoding).decode(bytes);
    } catch {
      // Continue to the next candidate.
    }
  }
  return utf8;
}

async function runDocumentAnalysis() {
  const project = currentDocumentProject();
  if (!project) {
    alert("请先导入 txt 或 md 文档。");
    return;
  }
  const mode = normalizeDocumentMode(document.querySelector("#documentMode").value);
  const baseModeAiEnabled = modeCanOptionallyCallAi(mode) && Boolean(document.querySelector("#documentUseAiForBaseModes")?.checked);
  const shouldCallAi = modeCallsAi(mode) || baseModeAiEnabled;
  const api = shouldCallAi ? getDocumentAnalysisApi() : null;
  if (shouldCallAi && !api) {
    const message = modeCallsAi(mode)
      ? "精炼模式和深度模式必须调用聊天/生成类模型。请在文档分析模型中选择模型，或先设置默认全局模型。"
      : "当前已开启快速/章节模式的 AI 增强，但没有可用聊天/生成类模型。请先选择模型，或关闭该增强开关。";
    await showConfirmDialog({
      title: "需要选择模型",
      message,
      confirmText: "知道了"
    });
    return;
  }
  project.analysisApiGroupId = api?.id || "";
  project.analysisModel = api?.model || "";
  project.analysisModelKey = document.querySelector("#documentApiSelect")?.value || getDefaultDocumentModelKey();
  project.useAiForBaseModes = baseModeAiEnabled;
  state.documentAnalysisUseAiForBaseModes = baseModeAiEnabled;
  project.mode = mode;
  project.rag = {
    ...state.ragSettings,
    enabled: document.querySelector("#documentUseRag").checked
  };
  project.updatedAt = nowText();

  setRuntimeTask("文档分析", shouldCallAi ? `模型分析中：${api.model}` : `${documentModeLabel(mode)} 本地分析中`);
  pushRuntimeLog("document", shouldCallAi ? `开始分析《${project.name}》，模式：${documentModeLabel(mode)}，模型：${api.model}` : `开始分析《${project.name}》，模式：${documentModeLabel(mode)}，不调用模型`);
  const chapters = modeUsesChapters(mode) ? splitNovelChapters(project.text) : [{ title: "全文", text: project.text }];
  if (baseModeAiEnabled) {
    setRuntimeTask("文档分析", `AI 增强中：${api.model}`, { record: false });
    pushRuntimeLog("document", `快速/章节模式启用 AI 增强：${api.model}`);
  }
  let chapterAnalyses = chapters.map((chapter, index) => analyzeChapter(chapter, index));
  let characters = extractCharacters(project.text, chapterAnalyses);
  project.chapters = modeUsesChapters(mode) ? chapterAnalyses : [];
  project.characters = characters;
  project.analysis = buildNovelAnalysis(project.text, chapterAnalyses, characters, project.rag);

  if (!shouldCallAi) {
    project.analysis.aiMemo = `${documentModeLabel(mode)}已完成：使用本地规则进行${mode === "chapter" ? "章节拆解、" : ""}角色候选和小说概括。`;
    pushRuntimeLog("document", `分析完成《${project.name}》，识别角色 ${project.characters.length} 个`);
    saveState();
    renderAll();
    resetRuntimeTask();
    return;
  }

  try {
    pushRuntimeLog("api", `请求模型：${api.model} · ${api.name || api.type}`);
    const aiResult = await analyzeDocumentWithAi(api, project, chapters, chapterAnalyses, characters);
    if (aiResult.analysis) {
      project.analysis = { ...project.analysis, ...aiResult.analysis };
    }
    if (aiResult.chapters?.length && modeUsesChapters(mode)) {
      chapterAnalyses = mergeChapterAnalyses(chapterAnalyses, aiResult.chapters);
      project.chapters = chapterAnalyses;
    }
    if (aiResult.characters?.length) {
      characters = buildCharactersFromAi(aiResult.characters, chapterAnalyses, project);
      project.characters = characters;
    }
    project.analysis.aiMemo = aiResult.memo || `已调用模型 ${api.model} 进行${baseModeAiEnabled ? "基础模式 AI 增强" : "结构化分析"}。`;
    pushRuntimeLog("document", `分析完成《${project.name}》，识别角色 ${project.characters.length} 个`);
  } catch (error) {
    project.analysis = {
      summary: "模型分析失败，未采用本地粗略分析结果。",
      aiMemo: `模型分析失败：${error.message || error}`
    };
    project.chapters = [];
    project.characters = [];
    pushRuntimeLog("error", `文档分析失败：${error.message || error}`);
  }

  saveState();
  renderAll();
  resetRuntimeTask();
}

function getDocumentAnalysisApi() {
  const selected = document.querySelector("#documentApiSelect")?.value || "";
  const selectedApi = selected ? resolveModelSelection(selected) : null;
  if (selectedApi && !isLikelyEmbeddingModel(selectedApi.model)) return selectedApi;
  if (selectedApi && isLikelyEmbeddingModel(selectedApi.model)) {
    pushRuntimeLog("warning", `已阻止使用嵌入/RAG 模型 ${selectedApi.model} 进行正文分析`);
    return null;
  }
  if (state.defaultGlobalModel && !isLikelyEmbeddingModel(state.defaultGlobalModel) && state.apiGroups[0]) {
    return withEffectiveModel(state.apiGroups[0], state.defaultGlobalModel);
  }
  const firstChatModel = state.models.find((model) => model.apiGroupId && !isLikelyEmbeddingModel(model.name));
  if (firstChatModel) return resolveModelSelection(firstChatModel.id);
  const firstChatApi = state.apiGroups.find((group) => group.model && !isLikelyEmbeddingModel(group.model));
  if (firstChatApi) return withEffectiveModel(firstChatApi);
  return null;
}

function resolveModelSelection(value) {
  if (!value) return null;
  if (value.startsWith("api:")) {
    const rest = value.slice(4);
    const divider = rest.indexOf(":");
    const apiGroupId = divider >= 0 ? rest.slice(0, divider) : rest;
    const model = divider >= 0 ? rest.slice(divider + 1) : "";
    const api = state.apiGroups.find((group) => group.id === apiGroupId);
    return api ? withEffectiveModel(api, safeDecode(model || "")) : null;
  }
  if (value === "global" && state.defaultGlobalModel && state.apiGroups[0]) {
    return withEffectiveModel(state.apiGroups[0], state.defaultGlobalModel);
  }
  const model = state.models.find((item) => item.id === value || item.name === value);
  if (model?.apiGroupId) {
    const api = state.apiGroups.find((group) => group.id === model.apiGroupId);
    return api ? withEffectiveModel(api, model.name) : null;
  }
  const api = state.apiGroups.find((group) => group.id === value);
  return api ? withEffectiveModel(api) : null;
}

function safeDecode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function isLikelyEmbeddingModel(modelName) {
  return /(^|[-_:])(?:bge|embed|embedding|e5|gte|nomic-embed|mxbai-embed|text-embedding|snowflake-arctic-embed)(?:[-_:]|$)/i.test(String(modelName || ""));
}

function getDefaultDocumentModelKey() {
  if (state.defaultGlobalModel && !isLikelyEmbeddingModel(state.defaultGlobalModel)) return "global";
  const firstApiModel = state.models.find((model) => model.apiGroupId && !isLikelyEmbeddingModel(model.name));
  if (firstApiModel) return firstApiModel.id;
  const firstApi = state.apiGroups.find((group) => group.model && !isLikelyEmbeddingModel(group.model));
  return firstApi ? `api:${firstApi.id}:${encodeURIComponent(firstApi.model)}` : "";
}

function cleanNovelText(text) {
  return String(text || "")
    .replace(/\r/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function splitNovelChapters(text) {
  const lines = text.split("\n");
  const chapters = [];
  let current = { title: "开篇", text: "" };
  const chapterPattern = /^\s*(第[一二三四五六七八九十百千万零〇\d]+[章节回卷幕部].{0,40}|Chapter\s+\d+.{0,40})\s*$/i;
  for (const line of lines) {
    if (chapterPattern.test(line) && current.text.trim()) {
      chapters.push(current);
      current = { title: line.trim(), text: "" };
    } else if (chapterPattern.test(line)) {
      current.title = line.trim();
    } else {
      current.text += `${line}\n`;
    }
  }
  if (current.text.trim()) chapters.push(current);
  if (chapters.length > 1) return chapters;

  const chunks = [];
  const size = 4200;
  for (let i = 0; i < text.length; i += size) {
    chunks.push({ title: `片段 ${chunks.length + 1}`, text: text.slice(i, i + size) });
  }
  return chunks;
}

function analyzeChapter(chapter, index) {
  const text = chapter.text.trim();
  const sentences = getSentences(text);
  const characters = [...new Set(extractNameHits(text).map((hit) => hit.name))].slice(0, 12);
  return {
    index: index + 1,
    title: chapter.title || `章节 ${index + 1}`,
    length: text.length,
    summary: sentences.slice(0, 3).join("。") || text.slice(0, 120),
    events: findImportantSentences(sentences).slice(0, 5),
    characters
  };
}

function buildNovelAnalysis(text, chapters, characters, rag) {
  const sentences = getSentences(text);
  const conflictSentences = findImportantSentences(sentences).slice(0, 6);
  const topCharacters = characters.slice(0, 8).map((item) => item.name).join("、") || "未识别";
  const sceneWords = inferSceneWords(text);
  return {
    summary: `全文约 ${text.length} 字，拆分为 ${chapters.length} 个分析单元。核心出场人物包括：${topCharacters}。${sentences.slice(0, 3).join("。")}`,
    conflicts: conflictSentences.join("\n") || "未发现明显冲突句，可在后续 AI 精炼中补充。",
    style: inferNarrativeStyle(text),
    world: sceneWords || "暂未识别出稳定世界观关键词。",
    worldDetail: `场景关键词：${sceneWords || "未识别"}\n主要冲突：${conflictSentences.slice(0, 4).join("\n") || "未识别"}`,
    storyMemory: chapters.slice(0, 12).map((chapter) => `${chapter.title}：${chapter.summary}`).join("\n"),
    rag: rag?.enabled
      ? `本次记录启用 RAG。接口：${getApiName(rag.apiGroupId)}；模型：${rag.model || "未指定"}；切块：${rag.chunkSize || 1800}；重叠：${rag.overlap || 180}。`
      : "本次未启用 RAG。"
  };
}

function extractCharacters(text, chapterAnalyses) {
  const hits = extractNameHits(text);
  const byName = new Map();
  hits.forEach((hit) => {
    const existing = byName.get(hit.name) || { name: hit.name, count: 0, evidence: [] };
    existing.count += 1;
    if (existing.evidence.length < 4) existing.evidence.push(hit.snippet);
    byName.set(hit.name, existing);
  });
  return [...byName.values()]
    .sort((a, b) => b.count - a.count)
    .filter((item) => isLikelyCharacterCandidate(item.name, item.evidence, item.count, chapterAnalyses))
    .slice(0, 24)
    .map((item) => {
      const chapters = chapterAnalyses.filter((chapter) => chapter.characters.includes(item.name)).map((chapter) => chapter.title).slice(0, 8);
      const character = {
        id: uid(),
        name: item.name,
        count: item.count,
        chapters,
        evidence: item.evidence,
        confidence: Math.min(95, 45 + item.count * 5 + chapters.length * 3),
        roleTitle: inferCharacterRoleTitle(item.name, item.evidence),
        gender: inferCharacterGender(item.evidence),
        age: inferCharacterAge(item.evidence),
        species: inferCharacterSpecies(item.evidence),
        height: inferCharacterHeight(item.evidence),
        build: inferCharacterBuild(item.evidence),
        appearance: inferCharacterAppearance(item.evidence),
        personality: inferCharacterProfile(item.name, item.evidence),
        profile: inferCharacterProfile(item.name, item.evidence),
        style: inferCharacterStyle(item.evidence),
        personaPrompt: buildExtractedPersonaPrompt(item.name, item.evidence, chapters)
      };
      character.portraitPrompt = buildPersonaPortraitPrompt(character);
      return character;
    });
}

function extractNameHits(text) {
  const stop = new Set(["他们", "她们", "我们", "你们", "这个", "那个", "自己", "什么", "一个", "没有", "不是", "只是", "已经", "突然", "时候", "声音", "男人", "女人", "少年", "少女", "老人", "房间", "门口", "窗外", "世界", "系统", "任务", "章节", "故事"]);
  const patterns = [
    /(?:^|[。！？\n])\s*([\u4e00-\u9fa5]{2,4})(?:说|道|问|喊|叫|答|笑|哭|想|看|走|站|坐|抬|低|皱|摇|点头|摇头|沉默|开口|叹)/g,
    /“[^”]{1,80}”\s*([\u4e00-\u9fa5]{2,4})(?:说|道|问|答|喊|叫|笑|叹)/g,
    /(?:^|[\n。！？])\s*([\u4e00-\u9fa5]{2,4})[:：]\s*“?[^”\n]{1,80}/g
  ];
  const hits = [];
  patterns.forEach((pattern) => {
    let match;
    while ((match = pattern.exec(text)) !== null) {
      const name = match[1];
      if (stop.has(name) || !isLikelyCharacterName(name)) continue;
      const snippet = text.slice(Math.max(0, match.index - 45), Math.min(text.length, match.index + 95)).replace(/\s+/g, " ");
      if (!hasCharacterEvidence(name, snippet)) continue;
      hits.push({ name, snippet });
    }
  });
  return hits;
}

function hasCharacterEvidence(name, snippet) {
  const text = String(snippet || "");
  const escaped = String(name || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const nearAction = new RegExp(`${escaped}.{0,24}(说|道|问|喊|叫|答|笑|哭|想|看|走|站|坐|抬|低|皱|摇|点头|摇头|沉默|开口|叹|握|跑|追|救|抱|推|拉|望|听|看见|听见)`);
  const afterSpeech = new RegExp(`(说|道|问|喊|叫|答|笑|叹).{0,12}${escaped}`);
  const humanCue = /(他|她|少年|少女|男人|女人|女孩|男孩|老人|孩子|父亲|母亲|老师|学生|先生|小姐|队长|医生|警察|公主|王子|将军|老板|朋友|哥哥|姐姐|弟弟|妹妹)/;
  return nearAction.test(text) || afterSpeech.test(text) || (text.includes(name) && humanCue.test(text));
}

function isLikelyCharacterCandidate(name, evidence, count, chapterAnalyses) {
  const joined = (evidence || []).join(" ");
  if (!hasCharacterEvidence(name, joined)) return false;
  if (isNonCharacterConcept(name, joined)) return false;
  const chapterCount = chapterAnalyses.filter((chapter) => (chapter.characters || []).includes(name)).length;
  const strongCue = /(他|她|说|道|问|喊|叫|答|笑|哭|想|看|走|站|坐|父亲|母亲|老师|学生|先生|小姐|队长|医生|警察|公主|王子|将军)/.test(joined);
  return count >= 2 || chapterCount >= 2 || strongCue;
}

function isNonCharacterConcept(name, context = "") {
  const value = String(name || "");
  const joined = `${value} ${context}`;
  if (/(房间|门口|窗外|城市|世界|系统|任务|时间|事情|问题|结果|章节|故事|声音|眼睛|手指|心里|学校|公司|王国|帝国|村庄|森林|大海|天空|道路|广场|大厅|走廊|黑暗|光芒|真相|秘密|记忆|规则|设定)$/.test(value)) return true;
  if (/(地点|场景|物品|组织|势力|概念|事件|章节|标题|规则|设定|世界观)/.test(joined) && !/(角色|人物|他|她|说|问|答|喊|叫|父亲|母亲|老师|学生|先生|小姐)/.test(joined)) return true;
  return false;
}

function isLikelyCharacterName(name) {
  const value = String(name || "").trim();
  if (value.length < 2 || value.length > 6) return false;
  const stopWords = new Set([
    "这里", "那里", "现在", "今天", "明天", "昨天", "忽然", "突然", "然后", "于是", "但是", "因为", "所以", "只是", "已经", "没有", "不是", "可以", "不能", "应该", "知道", "看见", "听见", "声音", "眼睛", "手指", "心里", "房间", "门口", "窗外", "城市", "世界", "系统", "任务", "时间", "事情", "问题", "结果", "所有", "大家", "别人", "男人", "女人", "少年", "少女", "老人", "孩子", "父亲", "母亲", "老师", "同学", "章节", "片段", "故事", "小说", "全文", "开篇", "结尾", "主要", "核心", "当前", "突然间", "为什么", "怎么样"
  ]);
  if (stopWords.has(value)) return false;
  if (isNonCharacterConcept(value)) return false;
  if (/[的是了着过在有和与就都而及把被对为从到于以也却又还再很更最]/.test(value)) return false;
  if (/^[一二三四五六七八九十百千万零年月日上下左右前后东西南北中大小多少新旧高低]+$/.test(value)) return false;
  if (/^(第.+[章节回卷幕部]|片段\d*|Chapter\d*)$/i.test(value)) return false;
  return /^[\u4e00-\u9fa5A-Za-z·•]+$/.test(value);
}

function getSentences(text) {
  return text
    .split(/[。！？!?]\s*/)
    .map((item) => item.trim())
    .filter((item) => item.length >= 12)
    .slice(0, 400);
}

function findImportantSentences(sentences) {
  const keywords = /冲突|秘密|死亡|杀|逃|救|寻找|复仇|背叛|战争|危机|真相|失踪|毁灭|选择|命令|追|爱|恨|痛|恐惧|决定/;
  return sentences.filter((sentence) => keywords.test(sentence));
}

function inferNarrativeStyle(text) {
  const dialogueCount = (text.match(/[“”]/g) || []).length / 2;
  const suspense = /秘密|真相|失踪|阴影|沉默|黑暗|血|死亡|恐惧/.test(text);
  const action = /冲|跑|追|杀|战|拳|剑|枪|爆炸|逃/.test(text);
  const emotion = /爱|恨|泪|痛|心|温柔|孤独|害怕/.test(text);
  return [`对话密度：${dialogueCount > 30 ? "较高" : "普通"}`, suspense ? "悬疑感明显" : "", action ? "动作推进较强" : "", emotion ? "情绪描写较多" : ""].filter(Boolean).join("；");
}

function inferSceneWords(text) {
  const words = ["城市", "王国", "学院", "宗门", "公司", "战场", "宫殿", "村庄", "星舰", "末世", "魔法", "灵力", "异能", "警局", "医院", "学校", "森林", "海", "山", "梦境"];
  return words.filter((word) => text.includes(word)).slice(0, 12).join("、");
}

function inferCharacterProfile(name, evidence) {
  const joined = evidence.join("。");
  const traits = [];
  if (/冷|沉默|平静|淡淡/.test(joined)) traits.push("克制冷静");
  if (/笑|玩笑|挑眉/.test(joined)) traits.push("表达较外放");
  if (/怒|吼|咬牙/.test(joined)) traits.push("情绪爆发明显");
  if (/救|保护|挡/.test(joined)) traits.push("有保护倾向");
  if (/秘密|隐瞒|真相/.test(joined)) traits.push("可能背负秘密");
  return `${name} 是从文本中识别出的角色候选。${traits.length ? `初步特征：${traits.join("、")}。` : "当前证据较少，需进一步精炼。"}`;
}

function inferCharacterRoleTitle(name, evidence) {
  const joined = evidence.join(" ");
  const role = joined.match(new RegExp(`${name}.{0,12}(老师|学生|警察|医生|队长|公主|王子|皇帝|将军|修士|侍卫|经理|老板|杀手|侦探|骑士|魔法师|工程师|研究员)`))?.[1]
    || joined.match(/(老师|学生|警察|医生|队长|公主|王子|皇帝|将军|修士|侍卫|经理|老板|杀手|侦探|骑士|魔法师|工程师|研究员).{0,12}/)?.[1];
  return role ? `${role} / 来自原文提炼` : "来自文档分析的角色";
}

function inferCharacterGender(evidence) {
  const joined = evidence.join(" ");
  if (/她|姑娘|女孩|少女|女子|女人|母亲|姐姐|妹妹|公主|女王|夫人|小姐/.test(joined)) return "女性";
  if (/他|男孩|少年|男子|男人|父亲|哥哥|弟弟|王子|先生|少爷/.test(joined)) return "男性";
  return "未知";
}

function inferCharacterAge(evidence) {
  const joined = evidence.join(" ");
  if (/儿童|孩子|小孩|孩童/.test(joined)) return "儿童";
  if (/少年|少女|学生|年轻/.test(joined)) return "青少年/青年";
  if (/青年|年轻人/.test(joined)) return "青年";
  if (/中年/.test(joined)) return "中年";
  if (/老人|老者|年迈/.test(joined)) return "老年";
  return "未知";
}

function inferCharacterSpecies(evidence) {
  const joined = evidence.join(" ");
  if (/妖|狐|龙|精灵|恶魔|天使|兽人|血族|吸血鬼|鬼|灵/.test(joined)) return "非人/幻想种族待确认";
  if (/机器人|仿生|机体|AI|人工智能/.test(joined)) return "机械/人工智能";
  return "人类或未明";
}

function inferCharacterHeight(evidence) {
  const joined = evidence.join(" ");
  if (/高大|很高|颀长/.test(joined)) return "偏高";
  if (/矮小|娇小|瘦小/.test(joined)) return "偏矮";
  return "未知";
}

function inferCharacterBuild(evidence) {
  const joined = evidence.join(" ");
  if (/高大|强壮|结实|魁梧/.test(joined)) return "强壮/高大";
  if (/纤细|瘦|清瘦|单薄|娇小/.test(joined)) return "纤细/清瘦";
  return "未知";
}

function inferCharacterAppearance(evidence) {
  const joined = evidence.join(" ").replace(/\s+/g, " ");
  const match = joined.match(/[^。！？]{0,18}(头发|眼睛|眸|脸|衣|裙|袍|制服|盔甲|披风|发|瞳|身形)[^。！？]{0,30}/);
  return match ? match[0] : "原文未稳定识别，可在人工校对后补充。";
}

function inferCharacterStyle(evidence) {
  const joined = evidence.join(" ");
  if (/！/.test(joined)) return "台词情绪较强，适合保留明显语气起伏。";
  if (/？/.test(joined)) return "常处于追问、确认或推动信息的位置。";
  if (/沉默|低声|淡淡/.test(joined)) return "表达克制，适合短句和动作细节。";
  return "根据现有片段，建议保持自然叙事式回复，并结合动作描写。";
}

function buildExtractedPersonaPrompt(name, evidence, chapters) {
  return `你将扮演小说角色「${name}」。以下人设由文档分析自动提炼，需保持原文气质，并允许用户后续补充修订。\n\n【来源章节】\n${chapters.join("、") || "未记录"}\n\n【证据片段】\n${evidence.join("\n")}\n\n【扮演要求】\n保持角色语气、行动逻辑和与原文一致的情绪边界；未知设定不要胡乱确定，可用含蓄表达保留悬念。`;
}

async function analyzeDocumentWithAi(api, project, chapters, localChapters, localCharacters) {
  return analyzeDocumentWithAiV2(api, project, chapters, localChapters, localCharacters);
}

async function analyzeDocumentWithAiV2(api, project, chapters, localChapters, localCharacters) {
  const mode = normalizeDocumentMode(project.mode);
  const excerpt = buildDocumentExcerpt(project.text, chapters, mode);
  const localHints = localCharacters.slice(0, 12).map((item) => `${item.name}(${item.count})`).join("、") || "无可靠候选";
  const modeInstructions = {
    quick: `快速模式 AI 增强要求：
- 适合短篇、片段、会话内容或简单描述。
- 输出要短而准，只补强本地摘要、冲突、风格和少量高置信角色。
- characters 只返回证据明确的真实人物；没有明确人物时返回空数组。
- chapters 可以为空，或只返回“全文”一项。`,
    chapter: `章节模式 AI 增强要求：
- 适合中短篇小说，必须参考本地章节拆解，对章节 summary/events/characters 做校正。
- characters 只提取跨章节有证据的人物，不要把地点、组织、物品、情绪词当角色。
- analysis.storyMemory 应概括章节推进和后续创作需要记住的信息。`,
    refine: `精炼模式要求：
- 这是新增的深入模式，不替代快速/章节模式，必须调用 AI。
- 先参考本地规则预扫描候选，再用 AI 合并别名、剔除非人物、补充证据。
- 输出尽量短而准，重点给出全书/片段摘要、主要冲突、可保存世界设定、故事记忆和高可信角色。
- 不要扩写过度，不要把普通词、地点、组织误判为角色。`,
    deep: `深度模式要求：
- 这是新增的高精度模式，不替代快速/章节模式，必须调用 AI。
- 必须拆出章节/段落层级，chapters 尽量返回完整章节摘要、关键事件和出场角色。
- analysis.worldDetail 要包含地点、组织、规则、危险、资源、时代/制度等分层内容。
- analysis.storyMemory 要包含主线、时间线、伏笔、人物关系变化、后续续写必须记住的信息。
- characters 要尽量返回主要角色、重要配角和关系网，不确定字段写“未知”。`
  };
  const modeInstruction = modeInstructions[mode] || modeInstructions.quick;
  const prompt = `你是小说分析与角色提炼引擎。请只输出一个严格 JSON 对象，不要 Markdown，不要代码块，不要解释。

必须包含顶层键：analysis, chapters, characters, memo。

约束：
- 只把真实人物当角色，不能把地点、组织、物品、称号、章节名、动作词、情绪词当角色。
- characters 可以为空数组。
- 所有字符串都必须是普通 JSON 字符串。
- 每个角色都要有 evidence 数组，里面放短证据句。
- 不确定的字段写“未知”。

${modeInstruction}

JSON 结构：
{
  "analysis": {
    "summary": "",
    "conflicts": "",
    "style": "",
    "world": "",
    "worldDetail": "",
    "storyMemory": "",
    "memo": ""
  },
  "chapters": [
    {
      "title": "",
      "summary": "",
      "events": [""],
      "characters": [""]
    }
  ],
  "characters": [
    {
      "name": "",
      "aliases": [""],
      "role": "",
      "gender": "",
      "age": "",
      "species": "",
      "height": "",
      "build": "",
      "appearance": "",
      "profile": "",
      "personality": "",
      "style": "",
      "relations": "",
      "portraitPrompt": "",
      "evidence": [""],
      "confidence": 0
    }
  ],
  "memo": ""
}

本地候选仅供参考：${localHints}
文档名：${project.name}
模式：${documentModeLabel(mode)}
章节数量：${chapters.length}
原文摘录：
${excerpt}`;

  const content = await callChatApi(api, [
    { role: "system", content: "只输出严格 JSON 对象，顶层键必须是 analysis、chapters、characters、memo。" },
    { role: "user", content: prompt }
  ], { jsonMode: true, temperature: 0, task: "document-analysis", timeoutMs: 600000 });
  const parsed = await parseModelJsonWithRepair(content, api);
  return normalizeAiDocumentResult(parsed);
}

function buildDocumentExcerpt(text, chapters, mode = "refine") {
  const normalizedMode = normalizeDocumentMode(mode);
  const limit = normalizedMode === "deep" ? 26000 : normalizedMode === "refine" ? 16000 : 12000;
  if (text.length <= limit) return text;
  const pieces = [];
  pieces.push(text.slice(0, normalizedMode === "deep" ? 5200 : normalizedMode === "refine" ? 4200 : 3500));
  chapters.slice(0, normalizedMode === "deep" ? 24 : normalizedMode === "refine" ? 16 : 12).forEach((chapter) => {
    const body = chapter.text || "";
    pieces.push(`\n【${chapter.title}】\n${body.slice(0, normalizedMode === "deep" ? 1200 : normalizedMode === "refine" ? 1000 : 900)}`);
  });
  pieces.push(`\n【结尾片段】\n${text.slice(normalizedMode === "deep" ? -4200 : -2500)}`);
  return pieces.join("\n").slice(0, normalizedMode === "deep" ? 32000 : normalizedMode === "refine" ? 20000 : 16000);
}

function parseModelJson(content) {
  const raw = String(content || "").trim();
  try {
    return JSON.parse(raw);
  } catch {
    const block = raw.match(/```(?:json)?\s*([\s\S]*?)```/i)?.[1] || extractBalancedJson(raw);
    if (block) return parseLooseJsonLikeText(block);
    throw new Error(`模型没有返回可解析 JSON。返回开头：${raw.slice(0, 180)}`);
  }
}

async function parseModelJsonWithRepair(content, api) {
  try {
    return parseModelJson(content);
  } catch (firstError) {
    pushRuntimeLog("document", "模型返回了非标准 JSON，正在请求模型修复格式");
    const repaired = await callChatApi(api, [
      { role: "system", content: "你是 JSON 修复器。只能输出一个合法 JSON 对象，不能输出解释、Markdown 或代码块。" },
      {
        role: "user",
        content: `把下面内容整理为合法 JSON，字段必须包含 analysis、chapters、characters、memo。不能编造原文之外的人名；如果没有角色，characters 输出空数组。\n\n原始内容：\n${String(content || "").slice(0, 12000)}`
      }
    ], { jsonMode: true, temperature: 0, task: "document-json-repair", timeoutMs: 300000 });
    try {
      return parseModelJson(repaired);
    } catch (secondError) {
      throw new Error(`${firstError.message || firstError}；二次修复仍失败：${secondError.message || secondError}`);
    }
  }
}

function cleanJsonLikeText(text) {
  return String(text || "")
    .replace(/^\uFEFF/, "")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/,\s*([}\]])/g, "$1")
    .trim();
}

function parseLooseJsonLikeText(text) {
  const cleaned = cleanJsonLikeText(text)
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/([{,]\s*)([A-Za-z0-9_\u4e00-\u9fa5-]+)\s*:/g, '$1"$2":')
    .replace(/:\s*'([^']*)'/g, ': "$1"');
  return JSON.parse(cleaned);
}

function extractBalancedJson(text) {
  const raw = String(text || "");
  const start = raw.indexOf("{");
  if (start < 0) return "";
  let depth = 0;
  let inString = false;
  let escape = false;
  for (let i = start; i < raw.length; i += 1) {
    const char = raw[i];
    if (escape) {
      escape = false;
      continue;
    }
    if (char === "\\") {
      escape = true;
      continue;
    }
    if (char === '"') inString = !inString;
    if (inString) continue;
    if (char === "{") depth += 1;
    if (char === "}") depth -= 1;
    if (depth === 0) return raw.slice(start, i + 1);
  }
  return raw.slice(start);
}

function normalizeAiDocumentResult(result) {
  const analysis = result.analysis || {};
  return {
    analysis: {
      summary: analysis.summary || "",
      conflicts: Array.isArray(analysis.conflicts) ? analysis.conflicts.join("\n") : (analysis.conflicts || ""),
      style: analysis.style || "",
      world: Array.isArray(analysis.world) ? analysis.world.join("、") : (analysis.world || ""),
      worldDetail: analysis.worldDetail || analysis.world_detail || "",
      storyMemory: analysis.storyMemory || analysis.story_memory || "",
      aiMemo: analysis.memo || result.memo || ""
    },
    chapters: Array.isArray(result.chapters) ? result.chapters : [],
    characters: Array.isArray(result.characters) ? result.characters : [],
    memo: result.memo || analysis.memo || ""
  };
}

function mergeChapterAnalyses(localChapters, aiChapters) {
  return localChapters.map((chapter, index) => {
    const ai = aiChapters[index] || aiChapters.find((item) => item.title === chapter.title) || {};
    return {
      ...chapter,
      summary: ai.summary || chapter.summary,
      events: Array.isArray(ai.events) ? ai.events : chapter.events,
      characters: Array.isArray(ai.characters) ? ai.characters : chapter.characters
    };
  });
}

function buildCharactersFromAi(aiCharacters, chapterAnalyses, project) {
  return aiCharacters
    .filter((item) => isLikelyCharacterName(item.name) && isLikelyPersonFromAi(item))
    .slice(0, 40)
    .map((item) => {
      const evidence = Array.isArray(item.evidence) ? item.evidence.filter(Boolean).slice(0, 5) : [];
      const chapters = chapterAnalyses.filter((chapter) => (chapter.characters || []).includes(item.name)).map((chapter) => chapter.title).slice(0, 10);
      const profileParts = [item.role, item.profile, item.personality, item.relations].filter(Boolean);
      const character = {
        id: uid(),
        name: item.name,
        aliases: Array.isArray(item.aliases) ? item.aliases : [],
        roleTitle: item.role || "来自文档分析的角色",
        gender: item.gender || inferCharacterGender(evidence),
        age: item.age || inferCharacterAge(evidence),
        species: item.species || inferCharacterSpecies(evidence),
        height: item.height || inferCharacterHeight(evidence),
        build: item.build || inferCharacterBuild(evidence),
        appearance: item.appearance || inferCharacterAppearance(evidence),
        count: Math.max(1, evidence.length),
        chapters,
        evidence,
        confidence: Math.max(1, Math.min(100, Number(item.confidence) || 70)),
        profile: profileParts.join("；") || `${item.name} 是模型从《${project.name}》中提炼出的角色。`,
        personality: item.personality || item.profile || "",
        style: item.style || "根据原文语气进行角色化回复。",
        personaPrompt: buildExtractedPersonaPrompt(item.name, evidence, chapters)
      };
      character.portraitPrompt = item.portraitPrompt || buildPersonaPortraitPrompt(character);
      return character;
    });
}

function isLikelyPersonFromAi(item) {
  const name = String(item?.name || "");
  const joined = [item?.role, item?.profile, item?.personality, item?.appearance, ...(Array.isArray(item?.evidence) ? item.evidence : [])].join(" ");
  if (/世界|章节|故事|时间|声音|房间|城市|系统|任务|规则|设定|场景|冲突|记忆|真相|道路|门口|窗外|空气|黑暗|光芒/.test(name)) return false;
  if (/地点|场景|物品|概念|事件|章节|组织$|势力$/.test(joined) && !/角色|人物|男性|女性|少年|少女|人类|说|问|行动|外貌|性格/.test(joined)) return false;
  return Boolean(joined.trim());
}

function getApiName(id) {
  return state.apiGroups.find((group) => group.id === id)?.name || "未指定";
}

function saveExtractedCharacter(characterId) {
  const project = currentDocumentProject();
  if (!project) return;
  const character = project.characters.find((item) => item.id === characterId);
  if (!character || character.savedPersonaId) return;
  const persona = createPersonaFromCharacter(character, project);
  state.personas.push(persona);
  state.selected.personas = persona.id;
  character.savedPersonaId = persona.id;
  project.updatedAt = nowText();
  saveState();
  renderAll();
}

function saveAllExtractedPersonas() {
  const project = currentDocumentProject();
  if (!project) return;
  project.characters.filter((character) => !character.savedPersonaId).forEach((character) => {
    const persona = createPersonaFromCharacter(character, project);
    state.personas.push(persona);
    character.savedPersonaId = persona.id;
  });
  project.updatedAt = nowText();
  saveState();
  renderAll();
}

function saveWorldFromDocument() {
  const project = currentDocumentProject();
  if (!project?.analysis) {
    alert("请先完成文档分析。");
    return;
  }
  const groupId = state.activeGroups.worlds || state.groups.worlds[0]?.id || "";
  const world = {
    id: uid(),
    name: `${project.name} 世界设定`,
    groupId,
    genre: "文档分析提炼",
    mode: "普通",
    era: "由文档分析提炼，待人工校准",
    techLevel: project.analysis.world || "由文档分析提炼，待人工校准",
    timeline: project.analysis.storyMemory || "可根据后续分析补充时间线。",
    society: project.analysis.worldDetail || "可根据后续分析补充社会结构。",
    rules: project.analysis.worldDetail || project.analysis.world || "可根据后续分析补充世界规则。",
    locations: project.analysis.world || "可根据后续分析补充地点与势力。",
    conflicts: project.analysis.conflicts || "可根据后续分析补充核心冲突。",
    aesthetic: project.analysis.style || "可根据后续分析补充叙事与视觉风格。",
    prompt: `以下世界设定由文档《${project.name}》分析提炼。\n\n【世界与场景】\n${project.analysis.worldDetail || project.analysis.world || ""}\n\n【主要冲突】\n${project.analysis.conflicts || ""}\n\n【叙事风格】\n${project.analysis.style || ""}`,
    sourceDocumentId: project.id,
    createdAt: nowText(),
    updatedAt: nowText()
  };
  state.worlds.push(world);
  state.selected.worlds = world.id;
  saveState();
  renderAll();
  alert("已保存到世界设定库。");
}

function saveStoryFromDocument() {
  const project = currentDocumentProject();
  if (!project?.analysis) {
    alert("请先完成文档分析。");
    return;
  }
  const groupId = state.activeGroups.stories || state.groups.stories[0]?.id || "";
  const story = {
    id: uid(),
    name: `${project.name} 故事记忆`,
    groupId,
    length: project.text?.length > 30000 ? "长线" : "中线",
    mode: "普通",
    protagonist: project.characters?.[0]?.name || "待确认",
    antagonist: project.analysis.conflicts || "待确认",
    premise: project.analysis.summary || "由文档分析生成。",
    direction: project.analysis.storyMemory || project.chapters?.map((chapter) => `${chapter.title}：${chapter.summary}`).join("\n") || "",
    beats: project.chapters?.map((chapter) => `${chapter.title}\n${(chapter.events || []).join("\n")}`).join("\n\n") || "",
    relationship: project.characters?.map((character) => `${character.name}：${character.profile}`).join("\n") || "",
    pov: "由原文分析，待人工校准",
    tone: project.analysis.style || "未识别",
    ending: "由后续章节或人工规划补充",
    constraints: `叙事风格：${project.analysis.style || "未识别"}\n主要冲突：${project.analysis.conflicts || "未识别"}`,
    prompt: `以下故事记忆由文档《${project.name}》分析提炼。\n\n【摘要】\n${project.analysis.summary || ""}\n\n【故事记忆】\n${project.analysis.storyMemory || ""}\n\n【人物】\n${project.characters?.map((character) => `${character.name}：${character.profile}`).join("\n") || ""}`,
    sourceDocumentId: project.id,
    createdAt: nowText(),
    updatedAt: nowText()
  };
  state.stories.push(story);
  state.selected.stories = story.id;
  saveState();
  renderAll();
  alert("已保存到故事设定库。");
}

function createPersonaFromCharacter(character, project) {
  const groupId = document.querySelector("#documentPersonaGroup")?.value || state.groups.personas[0]?.id || "";
  const persona = {
    id: uid(),
    name: character.name,
    groupId,
    mode: "普通",
    tags: `文档提炼,${project.name}`,
    roleTitle: character.roleTitle || `来自《${project.name}》的角色`,
    gender: character.gender || "未知",
    age: character.age || "未知",
    species: character.species || "未知",
    height: character.height || "未知",
    build: character.build || "未知",
    core: character.profile,
    appearance: character.appearance || "原文未稳定识别，可在人工校对后补充。",
    personality: character.personality || character.profile,
    memory: `来源文档：${project.fileName}\n出现章节：${(character.chapters || []).join("、") || "未记录"}\n证据：\n${(character.evidence || []).join("\n")}`,
    style: character.style,
    prompt: character.personaPrompt,
    portraitPrompt: character.portraitPrompt,
    sourceDocumentId: project.id,
    createdAt: nowText(),
    updatedAt: nowText()
  };
  persona.portraitPrompt ||= buildPersonaPortraitPrompt(persona);
  return persona;
}

function exportCurrentDocumentProject() {
  const project = currentDocumentProject();
  if (!project) return;
  downloadJson(`${project.name}-分析档案.json`, project);
}

function deleteCurrentDocumentProject() {
  const project = currentDocumentProject();
  if (!project || !confirm("确认删除当前文档分析项目？已保存到人设库的人物不会删除。")) return;
  state.documentProjects = state.documentProjects.filter((item) => item.id !== project.id);
  state.activeDocumentProjectId = state.documentProjects[0]?.id || null;
  saveState();
  renderAll();
}

function renderSettings() {
  const list = document.querySelector("#apiGroupList");
  list.innerHTML = state.apiGroups.map((group) => `<button class="stack-item item-button ${group.id === editingApiId ? "active" : ""}" data-api="${group.id}"><div class="item-title">${escapeHtml(group.name)}</div><div class="item-meta">${escapeHtml(group.type)} · ${escapeHtml(group.model || "未设模型")}</div></button>`).join("");
  list.querySelectorAll("[data-api]").forEach((button) => {
    button.addEventListener("click", () => {
      editingApiId = button.dataset.api;
      renderSettings();
    });
  });
  const active = state.apiGroups.find((group) => group.id === editingApiId) || state.apiGroups[0] || {};
  document.querySelector("#apiName").value = active.name || "";
  document.querySelector("#apiType").value = active.type || "ollama";
  document.querySelector("#apiEndpoint").value = active.endpoint || "";
  document.querySelector("#apiModel").value = active.model || "";
  document.querySelector("#apiKey").value = active.apiKey || "";
  document.querySelector("#comfyEndpoint").value = state.backends.comfy || "";
  document.querySelector("#webuiEndpoint").value = state.backends.webui || "";
  document.querySelector("#ttsEndpoint").value = state.backends.tts || "";
  document.querySelector("#defaultGroupName").value = state.groups.personas[0]?.name || "默认";
  document.querySelector("#defaultGlobalModel").value = state.defaultGlobalModel || "";
  fillApiSelect("#ragApiSelect", "不指定接口");
  document.querySelector("#ragEnabled").checked = Boolean(state.ragSettings.enabled);
  document.querySelector("#ragApiSelect").value = state.ragSettings.apiGroupId || "";
  document.querySelector("#ragModel").value = state.ragSettings.model || "";
  document.querySelector("#ragChunkSize").value = state.ragSettings.chunkSize || 1800;
  document.querySelector("#ragOverlap").value = state.ragSettings.overlap || 180;
  renderRuntimeMonitor();
}

function renderModels() {
  const sourceList = document.querySelector("#modelSourceList");
  const catalog = document.querySelector("#modelCatalog");
  const log = document.querySelector("#modelRefreshLog");
  if (!sourceList || !catalog || !log) return;

  const apiSources = state.apiGroups.map((group) => ({
    name: group.name,
    detail: `${group.type} · ${group.endpoint || "未设地址"}`,
    id: group.id
  }));
  const dirSources = state.modelDirectories.map((dir) => ({
    name: dir.name || dir.path,
    detail: `本地目录 · ${dir.path}`,
    id: dir.id
  }));
  const sources = [...apiSources, ...dirSources];
  sourceList.innerHTML = sources.length
    ? sources.map((source) => `<div class="stack-item"><div class="item-title">${escapeHtml(source.name)}</div><div class="item-meta">${escapeHtml(source.detail)}</div></div>`).join("")
    : `<p class="muted">还没有模型来源。请先添加 API 分组或本地目录。</p>`;

  catalog.innerHTML = state.models.length
    ? `<div class="model-row model-head"><strong>模型</strong><strong>来源</strong><strong>刷新时间</strong></div>${state.models.map((model) => `<div class="model-row"><span>${escapeHtml(model.name)}</span><span>${escapeHtml(model.sourceName)} · ${escapeHtml(model.sourceType)}</span><span>${escapeHtml(model.refreshedAt || "")}</span></div>`).join("")}`
    : `<p class="muted">还没有拉取到模型。点击“拉取 Ollama 模型”或“扫描本地目录”。</p>`;

  log.textContent = state.modelRefreshLog.slice(-8).reverse().join("\n") || "等待刷新模型目录。";
}

function renderGenerators() {
  const imageSelect = document.querySelector("#imageBackendSelect");
  imageSelect.innerHTML = "";
  imageSelect.add(new Option(`ComfyUI · ${state.backends.comfy}`, "comfy"));
  imageSelect.add(new Option(`WebUI · ${state.backends.webui}`, "webui"));
  const voiceSelect = document.querySelector("#voiceBackendSelect");
  voiceSelect.innerHTML = "";
  voiceSelect.add(new Option(`TTS · ${state.backends.tts}`, "tts"));
}

function renderAll() {
  renderDashboard();
  renderLibrary("personas");
  renderLibrary("users");
  renderLibrary("worlds");
  renderLibrary("stories");
  renderChat();
  renderDocuments();
  renderSettings();
  renderModels();
  renderGenerators();
  renderModelDatalist();
  document.querySelector("#modeToggle").checked = state.mode === "nsfw";
  applyTooltips();
  refreshHardwareStatus();
  setRuntimeTask(runtimeState.task, runtimeState.detail, { record: false });
}

function fillSelect(selector, items, placeholder) {
  const select = document.querySelector(selector);
  select.innerHTML = "";
  select.add(new Option(placeholder, ""));
  items.forEach((item) => select.add(new Option(item.name, item.id)));
}

function fillApiSelect(selector, placeholder = "") {
  const select = document.querySelector(selector);
  select.innerHTML = "";
  if (placeholder) select.add(new Option(placeholder, ""));
  state.apiGroups.forEach((group) => select.add(new Option(group.name, group.id)));
}

function fillDocumentModelSelect(selector) {
  const select = document.querySelector(selector);
  select.innerHTML = "";
  select.add(new Option("请选择模型，未选择不会分析", ""));
  if (state.defaultGlobalModel) {
    const option = new Option(`默认全局模型 · ${state.defaultGlobalModel}${isLikelyEmbeddingModel(state.defaultGlobalModel) ? "（嵌入模型，不可用于分析）" : ""}`, "global");
    option.disabled = isLikelyEmbeddingModel(state.defaultGlobalModel);
    select.add(option);
  }
  if (state.ragSettings.apiGroupId && state.ragSettings.model) {
    const ragApi = state.apiGroups.find((group) => group.id === state.ragSettings.apiGroupId);
    const option = new Option(`RAG 嵌入模型 · ${ragApi?.name || "未指定接口"} / ${state.ragSettings.model}（不用于正文分析）`, `api:${state.ragSettings.apiGroupId}:${encodeURIComponent(state.ragSettings.model)}`);
    option.disabled = true;
    select.add(option);
  }
  state.models
    .filter((model) => model.apiGroupId && !isLikelyEmbeddingModel(model.name))
    .forEach((model) => select.add(new Option(`${model.name} · ${model.sourceName}`, model.id)));
  state.apiGroups
    .filter((group) => group.model && !isLikelyEmbeddingModel(group.model))
    .forEach((group) => select.add(new Option(`${group.model} · ${group.name}`, `api:${group.id}:${encodeURIComponent(group.model)}`)));
}

function renderModelDatalist() {
  let datalist = document.querySelector("#modelOptions");
  if (!datalist) {
    datalist = document.createElement("datalist");
    datalist.id = "modelOptions";
    document.body.appendChild(datalist);
  }
  datalist.innerHTML = state.models.map((model) => `<option value="${escapeHtml(model.name)}">${escapeHtml(model.sourceName)}</option>`).join("");
}

function getById(type, id) {
  return state[type].find((item) => item.id === id);
}

function composePrompt() {
  const persona = getById("personas", document.querySelector("#composePersona").value);
  const world = getById("worlds", document.querySelector("#composeWorld").value);
  const story = getById("stories", document.querySelector("#composeStory").value);
  const modeLine = state.mode === "nsfw"
    ? "当前为 NSFW 创作模式。保持成年人、合规、明确边界，不生成违法或平台禁止内容。"
    : "当前为普通创作模式。保持全年龄、合规、清晰叙事。";
  const sections = [
    "# AI 创作调用提示词",
    modeLine,
    persona ? `\n## 人设\n${fillTemplate(persona.prompt || persona.core || "", persona)}` : "",
    world ? `\n## 世界设定\n${fillTemplate(world.prompt || world.rules || "", world)}` : "",
    story ? `\n## 故事设定\n${fillTemplate(story.prompt || story.premise || "", story)}` : "",
    "\n## 输出要求\n保持设定连续；主动补足细节；不要覆盖已确认设定；需要分歧时先给 2-3 个方向。"
  ];
  document.querySelector("#composedPrompt").value = sections.filter(Boolean).join("\n");
}

async function callChatApi(apiGroup, messages) {
  if (!apiGroup) {
    return "未选择接口，已生成模拟回复：我会根据当前人设继续互动。";
  }
  const effectiveApi = withEffectiveModel(apiGroup);
  const options = arguments[2] || {};
  const temperature = typeof options.temperature === "number" ? options.temperature : 0.8;
  const jsonMode = Boolean(options.jsonMode);
  if (!effectiveApi.model) {
    throw new Error(`接口分组「${apiGroup.name || "未命名"}」没有设置模型，也没有默认全局模型。请在“接口与环境”或“默认模型”中设置。`);
  }
  if (window.desktopApi?.callChatApi) {
    pushRuntimeLog("api", `调用模型：${effectiveApi.model} · ${effectiveApi.name || effectiveApi.type}`);
    return window.desktopApi.callChatApi(effectiveApi, messages, options);
  }
  if (effectiveApi.type === "ollama") {
    const response = await fetch(getChatEndpoint(effectiveApi), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: effectiveApi.model, messages, stream: false, temperature, ...(jsonMode ? { format: "json" } : {}) })
    });
    const data = await response.json();
    return data.message?.content || data.response || JSON.stringify(data, null, 2);
  }
  const response = await fetch(getChatEndpoint(effectiveApi), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(effectiveApi.apiKey ? { Authorization: `Bearer ${effectiveApi.apiKey}` } : {})
    },
    body: JSON.stringify({ model: effectiveApi.model, messages, temperature, ...(jsonMode ? { response_format: { type: "json_object" } } : {}) })
  });
  const data = await response.json();
  return data.choices?.[0]?.message?.content || JSON.stringify(data, null, 2);
}

function getChatEndpoint(apiGroup) {
  if (apiGroup.type === "ollama") return `${getOllamaBaseUrl(apiGroup.endpoint)}/api/chat`;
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

function withEffectiveModel(apiGroup, explicitModel = "") {
  if (!apiGroup) return null;
  return {
    ...apiGroup,
    model: explicitModel || apiGroup.model || state.defaultGlobalModel || ""
  };
}

function resolvePersonaApi(persona, fallbackApi, chatSetting = {}) {
  const configuredApiId = chatSetting.apiGroupId || persona.apiGroupId;
  const boundApi = configuredApiId ? state.apiGroups.find((group) => group.id === configuredApiId) : null;
  const api = boundApi || fallbackApi;
  if (!api) return null;
  return withEffectiveModel(api, chatSetting.model || persona.modelOverride || "");
}

async function sendChatMessage() {
  const chat = syncChatSetupFromUi() || currentChat();
  const input = document.querySelector("#chatInput");
  const text = input.value.trim();
  if (!text) return;
  const userProfile = resolveChatUserProfile(chat);
  chat.messages.push({
    role: "user",
    name: userProfile?.name || "用户",
    speakerType: userProfile ? "userProfile" : "user",
    speakerId: userProfile?.id || "",
    content: text,
    time: nowText()
  });
  input.value = "";
  saveState();
  renderChat();
  await runAiRound({ triggeredByUser: true });
}

async function runAiRound(options = {}) {
  const settings = options instanceof Event ? {} : options;
  const chat = syncChatSetupFromUi() || currentChat();
  const fallbackApi = state.apiGroups.find((group) => group.id === chat.apiGroupId);
  const participants = (chat.participantIds || []).map((id) => getById("personas", id)).filter(Boolean);
  if (!participants.length) {
    const message = { role: "system", name: "会话提示", content: "请先在左侧通过“添加”从人设库分组中加入至少一个参与 AI 人设，再发送消息或轮询。", time: nowText() };
    chat.messages.push(message);
    saveState();
    renderChat();
    if (!settings.triggeredByUser) alert("请先选择参与 AI 人设。");
    return;
  }
  setRuntimeTask("多人聊天", `等待 ${participants.length} 个角色回复`);
  for (const persona of participants) {
    const setting = chat.participantSettings?.[persona.id] || {};
    const api = resolvePersonaApi(persona, fallbackApi, setting);
    const system = buildChatSystemPrompt(chat, persona, setting);
    const history = chat.messages.slice(-12).map((message) => ({
      role: message.role === "user" ? "user" : "assistant",
      content: `${message.name || message.role}：${message.content}`
    }));
    const messages = [{ role: "system", content: system }, ...history, { role: "user", content: `请以 ${persona.name} 的身份自然接话。不要解释设定，不要跳出角色。` }];
    try {
      setRuntimeTask("多人聊天", `${persona.name} 正在回复`);
      const content = await callChatApi(api, messages);
      chat.messages.push({ role: "assistant", name: persona.name, speakerType: "persona", speakerId: persona.id, content, time: nowText() });
    } catch (error) {
      chat.messages.push({ role: "system", name: "接口错误", content: String(error.message || error), time: nowText() });
    }
    saveState();
    renderChat();
  }
  resetRuntimeTask();
}

function buildChatSystemPrompt(chat, persona, setting = {}) {
  const userProfile = resolveChatUserProfile(chat);
  return [
    chat.roomPrompt ? `【聊天室整体设定】\n${chat.roomPrompt}` : "",
    userProfile ? `【用户 {{user}} 身份】\n${fillTemplate(userProfile.prompt || userProfile.core || `用户身份：${userProfile.name}`, userProfile)}` : "",
    `【角色人设】\n${fillTemplate(persona.prompt || persona.core || `你正在扮演 ${persona.name}。`, persona)}`,
    setting.extraPrompt ? `【本聊天室内的角色额外设定】\n${setting.extraPrompt}` : "",
    "【互动要求】\n根据最近对话自然接话，保持角色语气和行动逻辑。可以主动推进互动，但不要替用户发言。"
  ].filter(Boolean).join("\n\n");
}

async function refreshOllamaModels() {
  setRuntimeTask("模型刷新", "正在拉取接口模型");
  const logLines = [];
  for (const group of state.apiGroups) {
    try {
      const names = await fetchModelsForApiGroup(group);
      replaceModelsFromSource(`api:${group.id}`, names.map((name) => ({
        id: `api:${group.id}:${name}`,
        name,
        sourceId: `api:${group.id}`,
        sourceType: group.type === "ollama" ? "Ollama" : "API",
        sourceName: group.name,
        apiGroupId: group.id,
        refreshedAt: nowText()
      })));
      logLines.push(`接口「${group.name}」刷新 ${names.length} 个模型。`);
    } catch (error) {
      if (group.model) {
        replaceModelsFromSource(`api:${group.id}`, [{
          id: `api:${group.id}:${group.model}`,
          name: group.model,
          sourceId: `api:${group.id}`,
          sourceType: group.type === "ollama" ? "Ollama" : "API",
          sourceName: `${group.name}（配置模型）`,
          apiGroupId: group.id,
          refreshedAt: nowText()
        }]);
        logLines.push(`接口「${group.name}」无法拉取目录，已记录配置模型：${group.model}。`);
      } else {
        logLines.push(`接口「${group.name}」刷新失败：${error.message || error}`);
      }
    }
  }
  if (!logLines.length) logLines.push("没有可用 API 分组。");
  pushModelLog(logLines);
  saveState();
  renderAll();
  resetRuntimeTask();
}

async function fetchModelsForApiGroup(group) {
  if (window.desktopApi?.fetchModelsForApiGroup) {
    return window.desktopApi.fetchModelsForApiGroup(group);
  }
  if (group.type === "ollama") {
    const base = getOllamaBaseUrl(group.endpoint);
    const response = await fetch(`${base}/api/tags`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    return (data.models || []).map((model) => model.name).filter(Boolean);
  }

  const url = getOpenAiModelsUrl(group.endpoint);
  const response = await fetch(url, {
    headers: {
      ...(group.apiKey ? { Authorization: `Bearer ${group.apiKey}` } : {})
    }
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  return (data.data || data.models || []).map((model) => model.id || model.name).filter(Boolean);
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


async function scanLocalModels() {
  setRuntimeTask("模型扫描", "等待选择目录");
  const logLines = [];
  if (window.desktopApi?.scanModelDirectory) {
    const result = await window.desktopApi.scanModelDirectory();
    if (result?.canceled) {
      pushModelLog(["已取消本地目录扫描。"]);
      renderModels();
      resetRuntimeTask();
      return;
    }
    if (result?.directory) {
      addModelDirectory(result.directory);
      replaceModelsFromSource(`dir:${result.directory}`, (result.models || []).map((model) => ({
        id: `dir:${result.directory}:${model.path || model.name}`,
        name: model.name,
        path: model.path,
        sourceId: `dir:${result.directory}`,
        sourceType: "本地目录",
        sourceName: result.directory,
        refreshedAt: nowText()
      })));
      logLines.push(`本地目录「${result.directory}」扫描 ${result.models?.length || 0} 个模型。`);
    }
  } else {
    const manual = document.querySelector("#manualModelDir").value.trim();
    if (!manual) {
      logLines.push("当前不是桌面版，无法弹出目录选择；请先填写手动模型目录。");
    } else {
      addModelDirectory(manual);
      logLines.push(`已记录手动模型目录「${manual}」。桌面版运行时可扫描文件。`);
    }
  }
  pushModelLog(logLines);
  saveState();
  renderAll();
  resetRuntimeTask();
}

function addModelDirectory(path) {
  if (!path) return;
  if (!state.modelDirectories.some((dir) => dir.path === path)) {
    state.modelDirectories.push({ id: uid(), name: path.split(/[\\/]/).filter(Boolean).pop() || path, path, addedAt: nowText() });
  }
}

function replaceModelsFromSource(sourceId, models) {
  state.models = state.models.filter((model) => model.sourceId !== sourceId);
  state.models.push(...models);
  state.models.sort((a, b) => a.name.localeCompare(b.name, "zh-CN"));
}

function pushModelLog(lines) {
  state.modelRefreshLog.push(`[${nowText()}] ${lines.join(" | ")}`);
  state.modelRefreshLog = state.modelRefreshLog.slice(-50);
}

function clearModelCatalog() {
  if (!confirm("确认清空模型目录缓存？真实模型文件不会被删除。")) return;
  state.models = [];
  pushModelLog(["已清空模型目录缓存。"]);
  saveState();
  renderAll();
}

async function callImageBackend() {
  const backend = document.querySelector("#imageBackendSelect").value;
  const prompt = document.querySelector("#imagePrompt").value.trim();
  const negative = document.querySelector("#negativePrompt").value.trim();
  const result = document.querySelector("#imageResult");
  if (!prompt) {
    result.textContent = "请先输入生图提示词。";
    return;
  }
  try {
    let response;
    if (backend === "comfy") {
      const rawWorkflow = document.querySelector("#workflowJson").value.trim();
      const workflow = rawWorkflow ? replacePlaceholders(JSON.parse(rawWorkflow), { prompt, negative }) : { prompt };
      response = await fetch(`${state.backends.comfy.replace(/\/$/, "")}/prompt`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: workflow })
      });
    } else {
      response = await fetch(`${state.backends.webui.replace(/\/$/, "")}/sdapi/v1/txt2img`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, negative_prompt: negative, steps: 28, width: 768, height: 1024 })
      });
    }
    const data = await response.json();
    result.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    result.textContent = `请求失败：${error.message || error}\n提示：如浏览器阻止跨域，请使用本地代理或服务端包装调用。`;
  }
}

function replacePlaceholders(value, replacements) {
  if (Array.isArray(value)) {
    return value.map((item) => replacePlaceholders(item, replacements));
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, replacePlaceholders(item, replacements)]));
  }
  if (typeof value === "string") {
    return value.replace(/\{\{(prompt|negative)\}\}/g, (_, key) => replacements[key] || "");
  }
  return value;
}

async function callVoiceBackend() {
  const result = document.querySelector("#voiceResult");
  const text = document.querySelector("#voiceText").value.trim();
  const voice = document.querySelector("#voiceName").value.trim();
  if (!text) {
    result.textContent = "请先输入配音文本。";
    return;
  }
  try {
    const response = await fetch(state.backends.tts, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, voice })
    });
    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      result.textContent = JSON.stringify(await response.json(), null, 2);
    } else {
      result.textContent = `请求已完成。响应类型：${contentType || "未知"}，大小约 ${response.headers.get("content-length") || "未知"} 字节。`;
    }
  } catch (error) {
    result.textContent = `请求失败：${error.message || error}`;
  }
}

function seedDemo() {
  if (state.personas.length || state.worlds.length || state.stories.length) {
    if (!confirm("当前已有资产，仍要追加示例吗？")) return;
  }
  createAsset("personas", {
    name: "林烬",
    roleTitle: "失忆的遗迹修复师",
    tags: "冷静,慢热,机关术",
    core: "林烬能修复古代机械，却记不起自己为何会懂这些技术。他表面克制，真正目标是找回被抹去的十二年。",
    appearance: "灰黑短发，左手戴旧铜护腕，说话低而稳，思考时会敲两下桌面。",
    personality: "谨慎、责任感强，对承诺异常执着。害怕自己恢复记忆后变成另一个人。",
    style: "短句为主，偶尔用工程术语比喻情绪。",
    prompt: "你是林烬，失忆的遗迹修复师。保持冷静、慢热、谨慎的语气，用动作和细节表达情绪。"
  });
  createAsset("worlds", {
    name: "雾潮群岛",
    genre: "蒸汽奇幻",
    timeline: "百年前雾潮吞没大陆低地，幸存者迁往群岛。当前各岛靠灯塔链维持航路。",
    rules: "雾中存在会吞噬记忆的回声。蒸汽机关需要雾晶驱动，但雾晶会污染梦境。",
    locations: "北塔城：贸易中心。沉钟岛：废弃神庙。白帆会：航路垄断者。",
    conflicts: "灯塔链即将熄灭，各势力争夺最后的纯净雾晶。",
    aesthetic: "黄铜、潮湿石墙、海雾、低频钟声、旧航海图。",
    prompt: "雾潮群岛是蒸汽奇幻世界。创作时强调海雾、灯塔、记忆代价与群岛政治。"
  });
  createAsset("stories", {
    name: "最后一座灯塔",
    length: "中线",
    premise: "林烬收到一枚会发热的旧钥匙，被迫前往即将熄灭的沉钟岛灯塔。",
    direction: "从修复灯塔开始，逐步发现灯塔不是导航工具，而是封印记忆回声的装置。",
    beats: "1. 北塔城委托\n2. 海雾航行遇险\n3. 沉钟岛发现旧署名\n4. 白帆会追捕\n5. 灯塔启动但释放真相",
    relationship: "与领航员从互不信任到彼此托付秘密。",
    constraints: "悬疑推进，避免过早解释全部真相。",
    prompt: "围绕《最后一座灯塔》推进中线故事。保持悬疑、海雾压迫感和记忆代价。"
  });
}

function downloadJson(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}

function applyTooltips() {
  document.querySelectorAll("[data-tip]").forEach((element) => {
    if (!element.getAttribute("title")) {
      element.setAttribute("title", element.dataset.tip);
    }
  });
}

document.addEventListener("click", (event) => {
  if (!event.target.closest("#contextMenu")) closeContextMenu();
  const nav = event.target.closest(".nav-item");
  if (nav) switchView(nav.dataset.view);
});

document.querySelector("#modeToggle").addEventListener("change", (event) => {
  state.mode = event.target.checked ? "nsfw" : "normal";
  saveState();
});

document.querySelector("#exportWorkspace").addEventListener("click", () => {
  downloadJson(`AI-创作与世界-${new Date().toISOString().slice(0, 10)}.json`, state);
});

document.querySelector("#importWorkspace").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  const imported = JSON.parse(await file.text());
  legacyImageBacklog = collectLegacyImages(imported);
  state = normalizeState({ ...defaultState(), ...imported });
  stripLegacyImageData();
  await migrateLegacyImages();
  saveState();
  renderAll();
  event.target.value = "";
});

document.querySelector("#seedDemo").addEventListener("click", seedDemo);
document.querySelector("#composePrompt").addEventListener("click", composePrompt);

document.querySelector("#newChat").addEventListener("click", async () => {
  syncChatSetupFromUi();
  const name = await showInputDialog({
    title: "新建会话",
    message: "请输入会话名称。",
    value: `会话 ${state.chats.length + 1}`,
    confirmText: "创建"
  });
  if (!name?.trim()) return;
  const chat = { id: uid(), name: name.trim(), roomPrompt: "", apiGroupId: "", useUserProfile: false, userProfileId: "", participantIds: [], participantSettings: {}, messages: [] };
  state.chats.push(chat);
  state.activeChatId = chat.id;
  saveState();
  renderAll();
});

document.querySelector("#chatSelect").addEventListener("change", (event) => {
  state.activeChatId = event.target.value;
  saveState();
  renderChat();
});

document.querySelector("#saveChatSetup").addEventListener("click", () => {
  syncChatSetupFromUi();
  saveState();
  renderChat();
});

document.querySelector("#addChatPersona").addEventListener("click", () => {
  addChatParticipant(document.querySelector("#chatPersonaAddSelect")?.value || "");
});

document.querySelector("#sendChat").addEventListener("click", sendChatMessage);
document.querySelector("#runAiRound").addEventListener("click", runAiRound);

document.querySelector("#documentImport").addEventListener("change", importDocumentProject);
document.querySelector("#documentProjectSelect").addEventListener("change", (event) => {
  state.activeDocumentProjectId = event.target.value;
  saveState();
  renderDocuments();
});
document.querySelector("#documentUseAiForBaseModes").addEventListener("change", (event) => {
  state.documentAnalysisUseAiForBaseModes = event.target.checked;
  const project = currentDocumentProject();
  if (project) project.useAiForBaseModes = event.target.checked;
  saveState();
});
document.querySelector("#runDocumentAnalysis").addEventListener("click", runDocumentAnalysis);
document.querySelector("#exportDocumentProject").addEventListener("click", exportCurrentDocumentProject);
document.querySelector("#deleteDocumentProject").addEventListener("click", deleteCurrentDocumentProject);
document.querySelector("#saveAllExtractedPersonas").addEventListener("click", saveAllExtractedPersonas);
document.querySelector("#saveWorldFromDocument").addEventListener("click", saveWorldFromDocument);
document.querySelector("#saveStoryFromDocument").addEventListener("click", saveStoryFromDocument);
document.querySelector("#documentAddPersonaGroup").addEventListener("click", () => addGroup("personas"));
document.querySelector("#documentRenamePersonaGroup").addEventListener("click", () => renameGroup("personas", document.querySelector("#documentPersonaGroup").value));
document.querySelector("#documentMovePersonaGroupUp").addEventListener("click", () => moveGroup("personas", document.querySelector("#documentPersonaGroup").value, -1));
document.querySelector("#documentMovePersonaGroupDown").addEventListener("click", () => moveGroup("personas", document.querySelector("#documentPersonaGroup").value, 1));
document.querySelector("#documentDeletePersonaGroup").addEventListener("click", () => deleteGroup("personas", document.querySelector("#documentPersonaGroup").value));

document.querySelector("#refreshOllamaModels").addEventListener("click", refreshOllamaModels);
document.querySelector("#scanLocalModels").addEventListener("click", scanLocalModels);
document.querySelector("#addModelDir").addEventListener("click", () => {
  const path = document.querySelector("#manualModelDir").value.trim();
  if (!path) return;
  addModelDirectory(path);
  pushModelLog([`已加入模型目录「${path}」。`]);
  saveState();
  renderAll();
});
document.querySelector("#clearModelCatalog").addEventListener("click", clearModelCatalog);

document.querySelector("#newApiGroup").addEventListener("click", () => {
  const group = { id: uid(), name: "新接口分组", type: "openai-compatible", endpoint: "https://api.openai.com/v1/chat/completions", model: "", apiKey: "" };
  state.apiGroups.push(group);
  editingApiId = group.id;
  saveState();
  renderSettings();
});

document.querySelector("#saveApiGroup").addEventListener("click", () => {
  let group = state.apiGroups.find((item) => item.id === editingApiId);
  if (!group) {
    group = { id: uid() };
    state.apiGroups.push(group);
    editingApiId = group.id;
  }
  Object.assign(group, {
    name: document.querySelector("#apiName").value || "未命名接口",
    type: document.querySelector("#apiType").value,
    endpoint: document.querySelector("#apiEndpoint").value,
    model: document.querySelector("#apiModel").value,
    apiKey: document.querySelector("#apiKey").value
  });
  saveState();
  renderAll();
});

document.querySelector("#saveRagSettings").addEventListener("click", () => {
  state.ragSettings = {
    enabled: document.querySelector("#ragEnabled").checked,
    apiGroupId: document.querySelector("#ragApiSelect").value,
    model: document.querySelector("#ragModel").value.trim(),
    chunkSize: Number(document.querySelector("#ragChunkSize").value) || 1800,
    overlap: Number(document.querySelector("#ragOverlap").value) || 180
  };
  saveState();
  renderAll();
});

document.querySelector("#saveGlobalModel").addEventListener("click", () => {
  state.defaultGlobalModel = document.querySelector("#defaultGlobalModel").value.trim();
  pushRuntimeLog("settings", state.defaultGlobalModel ? `默认全局模型已设为 ${state.defaultGlobalModel}` : "默认全局模型已清空");
  saveState();
  renderAll();
});

document.querySelector("#saveBackends").addEventListener("click", () => {
  state.backends.comfy = document.querySelector("#comfyEndpoint").value;
  state.backends.webui = document.querySelector("#webuiEndpoint").value;
  state.backends.tts = document.querySelector("#ttsEndpoint").value;
  state.defaultGlobalModel = document.querySelector("#defaultGlobalModel").value.trim();
  const defaultName = document.querySelector("#defaultGroupName").value.trim();
  if (defaultName) {
    Object.keys(state.groups).forEach((type) => {
      if (state.groups[type][0]) state.groups[type][0].name = defaultName;
    });
  }
  saveState();
  renderAll();
});

document.querySelector("#workflowImport").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  document.querySelector("#workflowJson").value = await file.text();
  event.target.value = "";
});

document.querySelector("#callImageBackend").addEventListener("click", callImageBackend);
document.querySelector("#callVoiceBackend").addEventListener("click", callVoiceBackend);

async function bootApp() {
  try {
    stripLegacyImageData();
    await migrateLegacyImages();
    saveState();
  } catch (error) {
    console.warn(error);
  }
  renderAll();
  setInterval(refreshHardwareStatus, 5000);
}

bootApp();
