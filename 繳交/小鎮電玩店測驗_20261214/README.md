---
title: 程式設計與實習（一）：小鎮電玩店測驗（three.js 兩小時實作）　作業筆記

---


# 程式設計與實習（一）：小鎮電玩店測驗（three.js 兩小時實作）　作業筆記

:::info
🌐 **作品網站（可直接執行）**：https://088775-cfchen.github.io/20261212/
📦 **程式碼壓縮檔下載**：https://088775-cfchen.github.io/20261212/%E7%B9%B3%E4%BA%A4/%E5%B0%8F%E9%8E%AE%E9%9B%BB%E7%8E%A9%E5%BA%97%E6%B8%AC%E9%A9%97_20261214/%E5%B0%8F%E9%8E%AE%E9%9B%BB%E7%8E%A9%E5%BA%97%E6%B8%AC%E9%A9%97_20261214_%E7%A8%8B%E5%BC%8F%E7%A2%BC.zip
💻 **GitHub 原始碼**：https://github.com/088775-cfchen/20261212
📝 **HackMD 筆記**：https://hackmd.io/@cfchen/BywWuk6eme
:::

## 詢問AI_1

> 需求卡：學習2：主角在街上走｜結果：成功｜2026/12/14 10:34:07

:::success
```tex!
【角色】你是熟悉 three.js 和網頁遊戲的程式老師，請用大一同學聽得懂的話說明你改了哪裡
【目標】把方塊換成一塊 3D 小鎮街區：地面、十字路口、5 棟房子和樹，其中一棟是「電玩店」
【使用對象】大一同學與老師，在電腦（鍵盤滑鼠）和手機（觸控）上試玩
【內容】地面是 40×40 的草地，中間有十字形灰色道路；4 棟一般房子用方塊加三角屋頂（Cone 4 面）組成，顏色都不同；電玩店放在路口旁，比較大、深紫色，屋頂上有發光招牌，用 CanvasTexture 寫「GAME 電玩店」（霓虹粉紅字、黑底），正面有一扇明顯的門；另外放 8 棵樹（圓柱樹幹＋球形樹冠）
【版面】相機從斜上方看整個街區（等角視角的感覺）；畫面全螢幕，改變視窗大小時跟著調整
【互動】這一步還不用操作，只要畫面正確；加入環境光和一盞會產生陰影的太陽光，房子要有影子
【限制】three.js 用資料夾裡的 lib/three.module.js，寫法是 import * as THREE from "three"（index.html 已設定 importmap），不要用 CDN，也不要載入外部模型、圖片或字型。3D 物件全部用 three.js 內建幾何（Box、Cylinder、Cone、Sphere、Plane）組合，招牌文字用 CanvasTexture 畫。3D 小鎮寫在 main.js，電玩測驗機寫在 arcade.js（main.js 用 import { openArcade } from "./arcade.js" 呼叫），index.html 不要改。題目在 data/questions.csv，用相對路徑讀取。請給我這一步要改的檔案的完整內容並註明檔名，每一段程式都加上中文註解，已經完成的功能要保留
【驗收條件】
1. 當我按住 ↑，應該看到主角往前走、手腳擺動，相機跟著
2. 當我撞到房子，應該看到主角停住、不會穿牆
3. 當我走到草地邊緣，應該看到主角走不出去

【回覆方式】
請提供修改後「完整」的檔案內容（不要只給片段），並註明檔名；最後用繁體中文三行以內說明你改了什麼。
```
:::

## 詢問後_程式碼_1
::::spoiler 按下顯示_程式碼_1
:::info
**.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs**
```javascript=
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ALLOWED_ROUTER_TOOLS = new Set(["agent", "ask_user", "askuser", "sql", "task", "todo"]);
const ALLOWED_ROUTER_AGENTS = new Set([
  "assessment-coordinator",
  "planning-coordinator",
  "execution-coordinator",
]);
// BEGIN PLATFORM GUARD EXTENSION CONSTANTS (vscode)
// END PLATFORM GUARD EXTENSION CONSTANTS
const ASSESSMENT_COVERAGE = new Set(["issue-only", "full"]);
const ASSESSMENT_COVERAGE_SOURCES = new Set(["default", "explicit-user"]);
const TOOL_NAME_ALIASES = new Map([
  ["runsubagent", "agent"],
  ["manage_todo_list", "todo"],
  ["managetodolist", "todo"],
  ["askuserquestion", "ask_user"],
  ["vscode_askquestions", "ask_user"],
]);

function parseObject(value) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value;
  }
  if (typeof value !== "string") {
    return {};
  }
  try {
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function decision(permissionDecision, permissionDecisionReason = undefined, updatedInput = undefined) {
  const hookSpecificOutput = {
    hookEventName: "PreToolUse",
    permissionDecision,
  };
  if (permissionDecisionReason) {
    hookSpecificOutput.permissionDecisionReason = permissionDecisionReason;
  }
  if (updatedInput) {
    hookSpecificOutput.updatedInput = updatedInput;
  }
  return { hookSpecificOutput };
}

function nativePreToolUseResult(result) {
  const output = result?.hookSpecificOutput;
  if (!output) return {};
  if (output.permissionDecision === "deny") {
    return {
      permissionDecision: "deny",
      permissionDecisionReason: output.permissionDecisionReason,
    };
  }
  if (output.updatedInput) {
    return {
      permissionDecision: output.permissionDecision,
      modifiedArgs: output.updatedInput,
    };
  }
  return {};
}

function nativePostToolUseResult(result) {
  const additionalContext = result?.hookSpecificOutput?.additionalContext;
  return typeof additionalContext === "string" && additionalContext
    ? { additionalContext }
    : {};
}

// BEGIN PLATFORM GUARD EXTENSION OUTPUT (vscode)
// END PLATFORM GUARD EXTENSION OUTPUT

function normalizedAgentName(toolInput) {
  return String(
    toolInput.agent_type
      ?? toolInput.agentType
      ?? toolInput.subagent_type
      ?? toolInput.subagentType
      ?? toolInput.agent_name
      ?? toolInput.agentName
      ?? toolInput.agent
      ?? "",
  ).toLowerCase();
}

function normalizedToolName(value) {
  const name = String(value ?? "").toLowerCase();
  return TOOL_NAME_ALIASES.get(name) ?? name;
}

// BEGIN PLATFORM GUARD EXTENSION PROBE (vscode)
// END PLATFORM GUARD EXTENSION PROBE

function targets(agentName, suffix) {
  return agentName === suffix || agentName.endsWith(`:${suffix}`);
}

function targetsProductAgent(agentName, suffix) {
  return agentName === `github-copilot-modernization:${suffix}`;
}

// BEGIN PLATFORM GUARD EXTENSION APPROVAL (vscode)
// END PLATFORM GUARD EXTENSION APPROVAL

function transcriptEvents(input) {
  const suppliedPath = input.transcript_path ?? input.transcriptPath;
  const sessionId = String(input.session_id ?? input.sessionId ?? "");
  const transcriptPath = suppliedPath || (/^[a-zA-Z0-9-]+$/.test(sessionId)
    ? path.join(os.homedir(), ".copilot", "session-state", sessionId, "events.jsonl")
    : "");
  if (!transcriptPath) {
    return [];
  }
  try {
    return fs.readFileSync(transcriptPath, "utf8")
      .split(/\r?\n/)
      .filter(Boolean)
      .map((line) => {
        try {
          return JSON.parse(line);
        } catch {
          return null;
        }
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

function assessmentPrompt(input) {
  const directPrompt = input.agent_prompt ?? input.agentPrompt ?? input.prompt;
  if (typeof directPrompt === "string" && directPrompt.trim()) {
    return directPrompt;
  }
  return String(
    transcriptEvents(input)
      .find((event) => event?.type === "user.message" && typeof event?.data?.content === "string")
      ?.data?.content ?? "",
  );
}

function assessmentConfig(prompt) {
  const text = String(prompt);
  const declarations = [...text.matchAll(/^(?:assessment-config|config):[^\r\n]*$/gmi)];
  if (declarations.length === 0) return { present: false, valid: true, value: {} };
  if (declarations.length !== 1) return { present: true, valid: false, value: {} };
  const match = declarations[0][0].match(/^(?:assessment-config|config):\s*(\{.*\})\s*$/i);
  if (!match) return { present: true, valid: false, value: {} };
  let value;
  try {
    value = JSON.parse(match[1]);
  } catch {
    return { present: true, valid: false, value: {} };
  }
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { present: true, valid: false, value: {} };
  }
  const coverage = value.analysisCoverage;
  return {
    present: true,
    valid: coverage === undefined || ASSESSMENT_COVERAGE.has(coverage),
    value,
  };
}

function commandText(toolInput) {
  for (const field of ["command", "script", "code"]) {
    if (typeof toolInput[field] === "string") {
      return toolInput[field];
    }
  }
  return "";
}

function assessmentCoverageArgument(command) {
  const containsCoverage = /(?:^|\s)--coverage(?:=|\s)/i.test(command);
  if (!containsCoverage) {
    return { valid: true, value: "issue-only" };
  }
  const matches = [...command.matchAll(
    /(?:^|\s)--coverage(?:=|\s+)(?:"([^"]+)"|'([^']+)'|([^\s;&|]+))/gi,
  )];
  if (matches.length !== 1) {
    return { valid: false, value: null };
  }
  const value = String(matches[0][1] ?? matches[0][2] ?? matches[0][3]).toLowerCase();
  return { valid: ASSESSMENT_COVERAGE.has(value), value };
}

function assessmentCoverageSourceArgument(command) {
  const matches = [...command.matchAll(
    /(?:^|\s)--coverage-source(?:=|\s+)(?:"([^"]+)"|'([^']+)'|([^\s;&|]+))/gi,
  )];
  if (matches.length !== 1) {
    return { valid: false, value: null };
  }
  const value = String(matches[0][1] ?? matches[0][2] ?? matches[0][3]).toLowerCase();
  return { valid: ASSESSMENT_COVERAGE_SOURCES.has(value), value };
}

// BEGIN PLATFORM GUARD EXTENSION FALLBACK (vscode)
// END PLATFORM GUARD EXTENSION FALLBACK

function serializedToolInput(toolInput) {
  try {
    return JSON.stringify(toolInput)
      .replaceAll("\\\\", "\\")
      .replaceAll("/", "\\")
      .toLowerCase();
  } catch {
    return "";
  }
}

function evaluateProductBoundary(toolName, toolInput) {
  if (toolName.includes("appmod-run-assessment-action")
    || toolName.includes("appmod-run-assessment-report")) {
    return decision(
      "deny",
      "Assessment MCP tools are forbidden. Use the native Assessment workflow through the required coordinator.",
    );
  }

  // BEGIN PLATFORM GUARD EXTENSION PRODUCT BOUNDARY (vscode)
// END PLATFORM GUARD EXTENSION PRODUCT BOUNDARY
  return null;
}

// BEGIN PLATFORM GUARD EXTENSION SCOPED GUARDS (vscode)
// END PLATFORM GUARD EXTENSION SCOPED GUARDS

function evaluateAssessmentTool(input, toolName, toolInput) {
  if (toolName !== "agent" && toolName !== "task") {
    const terminalTool = ["powershell", "bash", "execute", "runinterminal"].includes(toolName);
    const command = commandText(toolInput);
    const prompt = assessmentPrompt(input);
    let skipCoverageValidation = false;
    // BEGIN PLATFORM GUARD EXTENSION ASSESSMENT (vscode)
// END PLATFORM GUARD EXTENSION ASSESSMENT
    if (terminalTool
      && /batch-attempt\.mjs(?:['"])?\s+(?:commit|session-[a-z-]+)(?:\s|$)/i.test(command)) {
      return decision(
        "deny",
        "Assessment workers must publish their outcome and cannot commit workflow state or use lease-session commands.",
      );
    }
    if (terminalTool
      && /(?:^|\s)prepare-run(?:\s|$)/i.test(command)
      && !skipCoverageValidation) {
      const config = assessmentConfig(prompt);
      const requested = assessmentCoverageArgument(command);
      const requestedSource = assessmentCoverageSourceArgument(command);
      if (!config.valid) {
        return decision(
          "deny",
          "Assessment config must be one single-line JSON object with analysisCoverage set only to issue-only or full.",
        );
      }
      if (!requested.valid) {
        return decision(
          "deny",
          "prepare-run must use one literal --coverage value: issue-only or full.",
        );
      }
      if (!requestedSource.valid) {
        return decision(
          "deny",
          "Single prepare-run must use one literal --coverage-source value: default or explicit-user.",
        );
      }
      const expected = config.value.analysisCoverage ?? "issue-only";
      const expectedSource = Object.hasOwn(config.value, "analysisCoverage")
        ? "explicit-user"
        : "default";
      if (requested.value !== expected) {
        return decision(
          "deny",
          `Assessment coverage must match the explicit assessment-config handoff; expected ${expected}.`,
        );
      }
      if (requestedSource.value !== expectedSource) {
        return decision(
          "deny",
          `Assessment coverage source must match the explicit assessment-config handoff; expected ${expectedSource}.`,
        );
      }
    }
    return decision("allow");
  }
  return decision(
    "deny",
    "the Assessment phase agent has no subagent capability and must execute catalog skills itself.",
  );
}

export function evaluateModernizeTool(payload, { scope = "inline" } = {}) {
  const input = parseObject(payload);
  const nativeToolCall = Array.isArray(input.toolCalls) && input.toolCalls.length === 1
    ? parseObject(input.toolCalls[0])
    : {};
  const toolName = normalizedToolName(
    input.tool_name ?? input.toolName ?? input.name ?? nativeToolCall.name ?? "",
  );
  if (!toolName) {
    return decision("allow");
  }

  const toolInput = parseObject(
    input.tool_input
      ?? input.toolInput
      ?? input.toolArgs
      ?? input.input
      ?? input.arguments
      ?? input.args
      ?? nativeToolCall.args,
  );
  const productBoundary = evaluateProductBoundary(toolName, toolInput);
  if (productBoundary) {
    return productBoundary;
  }

  // BEGIN PLATFORM GUARD EXTENSION SCOPES (vscode)
// END PLATFORM GUARD EXTENSION SCOPES
  if (scope === "assessment") {
    return evaluateAssessmentTool(input, toolName, toolInput);
  }

  if (scope === "inline" && !ALLOWED_ROUTER_TOOLS.has(toolName)) {
    return decision(
      "deny",
      "modernize is a router and cannot read, write, search, browse, or execute commands directly; delegate to the required coordinator.",
    );
  }

  // BEGIN PLATFORM GUARD EXTENSION QUESTION (vscode)
// END PLATFORM GUARD EXTENSION QUESTION

  if (toolName !== "agent" && toolName !== "task") {
    return decision("allow");
  }

  const agentName = normalizedAgentName(toolInput);
  let prompt = String(toolInput.prompt ?? toolInput.task ?? toolInput.description ?? "");
  let updatedInput;

  if (scope === "inline"
    && ![...ALLOWED_ROUTER_AGENTS].some((allowedAgent) => targets(agentName, allowedAgent))) {
    return decision(
      "deny",
      "modernize can delegate only to phase coordinators; execution workers must be invoked by execution-coordinator.",
    );
  }

  if (scope === "inline" && targets(agentName, "assessment-coordinator")) {
    const config = assessmentConfig(prompt);
    if (!config.valid) {
      return decision(
        "deny",
        "assessment-coordinator requires exactly one single-line JSON config object; analysisCoverage may be only issue-only or full.",
      );
    }
    if (!config.present) {
      prompt = `${prompt.trimEnd()}\nconfig: {}`;
      updatedInput = { ...toolInput, prompt };
    }
  }

  // BEGIN PLATFORM GUARD EXTENSION DELEGATION (vscode)
// END PLATFORM GUARD EXTENSION DELEGATION

  return decision("allow", undefined, updatedInput);
}

export function evaluateCliGlobalTool(payload) {
  const input = parseObject(payload);
  const toolName = normalizedToolName(input.toolName ?? input.tool_name ?? input.name ?? "");
  const toolInput = parseObject(
    input.toolArgs
      ?? input.tool_input
      ?? input.toolInput
      ?? input.input
      ?? input.arguments
      ?? input.args,
  );
  if (toolName !== "agent" && toolName !== "task") {
    return {};
  }

  const agentName = normalizedAgentName(toolInput);
  const prompt = String(toolInput.prompt ?? toolInput.task ?? toolInput.description ?? "");

  // BEGIN PLATFORM GUARD EXTENSION CLI GLOBAL (vscode)
// END PLATFORM GUARD EXTENSION CLI GLOBAL

  if (!targetsProductAgent(agentName, "assessment-coordinator")) {
    return {};
  }

  const config = assessmentConfig(prompt);
  if (!config.valid) {
    return nativePreToolUseResult(decision(
      "deny",
      "assessment-coordinator requires exactly one single-line JSON config object; analysisCoverage may be only issue-only or full.",
    ));
  }
  if (!config.present) {
    return nativePreToolUseResult(decision(
      "allow",
      undefined,
      { ...toolInput, prompt: `${prompt.trimEnd()}\nconfig: {}` },
    ));
  }
  return {};
}

export function evaluateModernizePostTool(payload) {
  // BEGIN PLATFORM GUARD EXTENSION POST TOOL (vscode)
// END PLATFORM GUARD EXTENSION POST TOOL
  return {};
}

export function evaluateCliGlobalPostTool(payload) {
  return nativePostToolUseResult(evaluateModernizePostTool(payload));
}

function run() {
  let payload;
  try {
    payload = JSON.parse(fs.readFileSync(0, "utf8"));
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      throw new Error("hook input must be a JSON object");
    }
  } catch (error) {
    process.stderr.write(`Invalid modernization hook input: ${error.message}\n`);
    if (!process.argv.includes("--post")) {
      const denied = decision("deny", "Invalid modernization hook input; tool use cannot be validated.");
      process.stdout.write(`${JSON.stringify({
        ...denied,
        ...nativePreToolUseResult(denied),
      })}\n`);
      process.exitCode = 1;
    } else {
      process.stdout.write("{}\n");
    }
    return;
  }
  const cliGlobal = process.argv.includes("--cli-global");
  if (process.argv.includes("--post")) {
    const result = cliGlobal
      ? evaluateCliGlobalPostTool(payload)
      : evaluateModernizePostTool(payload);
    process.stdout.write(`${JSON.stringify(result)}\n`);
    return;
  }
  if (cliGlobal) {
    process.stdout.write(`${JSON.stringify(evaluateCliGlobalTool(payload))}\n`);
    return;
  }
  let scope = process.argv.includes("--assessment") ? "assessment" : "inline";
  if (process.argv.includes("--executor")) {
    scope = "executor";
  }
  // BEGIN PLATFORM GUARD EXTENSION RUN SCOPE (vscode)
// END PLATFORM GUARD EXTENSION RUN SCOPE
  const result = evaluateModernizeTool(payload, { scope });
  process.stdout.write(`${JSON.stringify({ ...result, ...nativePreToolUseResult(result) })}\n`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  run();
}
```
:::
:::info
**arcade.js**
```javascript=
// arcade.js：電玩測驗機的開啟、題目讀取與離開功能。
export function openArcade(onExit) {
  // 找到 index.html 中的 arcade 區塊。
  const box = document.getElementById("arcade");

  // 讓測驗機鋪滿畫面並置中顯示。
  box.style.display = "grid";
  box.style.placeItems = "center";
  box.style.background = "rgba(0,0,0,.82)";

  // 先顯示載入訊息。
  box.innerHTML =
    '<div id="arcade-card" style="max-width:720px;padding:24px;color:#fff;background:#16091f;border:4px solid #ff2bd6;border-radius:16px;font-size:24px;text-align:center;">正在讀取題目...</div>';

  // 找到剛建立的測驗機卡片。
  const card = document.getElementById("arcade-card");

  // 用相對路徑讀取題目 CSV。
  loadQuestions(card).catch((error) => {
    card.textContent = `題目讀取失敗：${error.message}`;
  });

  // 定義離開測驗機的函式。
  function closeArcade() {
    // 移除本次鍵盤監聽，避免重複開啟。
    window.removeEventListener("keydown", closeArcade);

    // 隱藏測驗機，並執行離開後的動作。
    box.style.display = "none";
    if (onExit) {
      onExit();
    }
  }

  // 任意鍵都可以離開測驗機。
  window.addEventListener("keydown", closeArcade);
}

// 從 data/questions.csv 讀取並顯示第一題。
async function loadQuestions(card) {
  // fetch 使用相對路徑，從 index.html 所在位置讀取。
  const response = await fetch("./data/questions.csv");

  // 檔案不存在或讀取失敗時，明確拋出錯誤。
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  // 讀取 CSV 的文字內容。
  const csvText = await response.text();

  // 移除 BOM，並依照換行切開每一列。
  const lines = csvText
    .replace(/^\uFEFF/, "")
    .trim()
    .split(/\r?\n/)
    .filter((line) => line.trim());

  // 第一列是標題，因此從第二列開始讀題目。
  const questionRows = lines
    .slice(1)
    .map((line) => line.split(","));

  // 沒有題目時，顯示明確錯誤。
  if (questionRows.length === 0) {
    throw new Error("questions.csv 沒有題目");
  }

  // 取得第一題的欄位。
  const row = questionRows[0];

  // 確認題目與四個選項都存在。
  if (row.length < 5) {
    throw new Error("第一題的欄位不完整");
  }

  // 清除載入訊息。
  card.replaceChildren();

  // 建立測驗機標題。
  const title = document.createElement("h2");
  title.textContent = "GAME 電玩測驗機";
  title.style.marginTop = "0";
  title.style.color = "#ff2bd6";
  card.append(title);

  // 顯示題目文字。
  const question = document.createElement("p");
  question.textContent = row[0];
  question.style.marginBottom = "20px";
  card.append(question);

  // 顯示 A、B、C、D 四個選項。
  const optionLabels = ["A", "B", "C", "D"];
  for (let index = 0; index < 4; index += 1) {
    const option = document.createElement("p");
    option.textContent = `${optionLabels[index]}：${row[index + 1]}`;
    option.style.margin = "8px 0";
    card.append(option);
  }
}
```
:::
:::info
**main.js**
```javascript=
// main.js：建立 40×40 的 3D 小鎮、主角移動、滑鼠觀景與碰撞。
import * as THREE from "three";
import { openArcade } from "./arcade.js";

// 建立 3D 場景，並使用藍天作為背景。
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

// 建立斜上方觀看的透視相機。
const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

// 初始相機先放在斜上方，之後由滑鼠觀景程式控制。
camera.position.set(28, 28, 28);
camera.lookAt(0, 0, 0);

// 建立 WebGL 繪圖器，並讓畫面填滿視窗。
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.prepend(renderer.domElement);

// 加入環境光，讓所有物體都有基本亮度。
const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
scene.add(ambientLight);

// 加入太陽光，並設定它可以產生陰影。
const sunLight = new THREE.DirectionalLight(0xffe6b3, 2.4);
sunLight.position.set(18, 30, 18);
sunLight.castShadow = true;
sunLight.shadow.mapSize.width = 2048;
sunLight.shadow.mapSize.height = 2048;
sunLight.shadow.camera.left = -30;
sunLight.shadow.camera.right = 30;
sunLight.shadow.camera.top = 30;
sunLight.shadow.camera.bottom = -30;
sunLight.shadow.camera.near = 1;
sunLight.shadow.camera.far = 90;
sunLight.shadow.bias = -0.0005;
sunLight.shadow.camera.updateProjectionMatrix();
scene.add(sunLight);

// 建立 40×40 的草地，並讓草地接收影子。
const grass = new THREE.Mesh(
  new THREE.PlaneGeometry(40, 40),
  new THREE.MeshStandardMaterial({
    color: 0x64b84a,
    roughness: 1
  })
);
grass.rotation.x = -Math.PI / 2;
grass.receiveShadow = true;
scene.add(grass);

// 建立十字路口共用的灰色道路材質。
const roadMaterial = new THREE.MeshStandardMaterial({
  color: 0x777777,
  roughness: 0.9
});

// 建立橫向道路，長度為 40。
const horizontalRoad = new THREE.Mesh(
  new THREE.BoxGeometry(40, 0.12, 8),
  roadMaterial
);
horizontalRoad.position.y = 0.06;
horizontalRoad.receiveShadow = true;
scene.add(horizontalRoad);

// 建立縱向道路，長度為 40。
const verticalRoad = new THREE.Mesh(
  new THREE.BoxGeometry(8, 0.12, 40),
  roadMaterial
);
verticalRoad.position.y = 0.06;
verticalRoad.receiveShadow = true;
scene.add(verticalRoad);

// 記錄房子與電玩店的碰撞範圍。
const collisionBoxes = [];

// 把一個物體的碰撞範圍加入清單。
function addCollisionBox(x, z, width, depth) {
  collisionBoxes.push({ x, z, width, depth });
}

// 建立一般房子：方塊房身加四面 Cone 屋頂。
function createHouse(x, z, color) {
  // 用 Group 把房身與屋頂組合成一棟房子。
  const house = new THREE.Group();

  // 房身使用 BoxGeometry。
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(5, 3.5, 5),
    new THREE.MeshStandardMaterial({
      color,
      roughness: 0.8
    })
  );
  body.position.y = 1.75;
  body.castShadow = true;
  body.receiveShadow = true;
  house.add(body);

  // 屋頂使用四面 ConeGeometry。
  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(3.6, 2.5, 4),
    new THREE.MeshStandardMaterial({
      color: 0x5b4033,
      roughness: 0.9
    })
  );
  roof.position.y = 4.25;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  roof.receiveShadow = true;
  house.add(roof);

  // 設定房子位置，並記錄碰撞範圍。
  house.position.set(x, 0, z);
  scene.add(house);
  addCollisionBox(x, z, 5.6, 5.6);
}

// 建立四棟顏色不同的一般房子。
createHouse(-11, -11, 0xe85d75);
createHouse(11, -11, 0x4a90e2);
createHouse(-11, 11, 0xf2c94c);
createHouse(11, 11, 0x55c58a);

// 建立電玩店的 Group，讓店身、門與招牌一起移動。
const arcadeShop = new THREE.Group();

// 建立比較大的深紫色店身。
const arcadeBody = new THREE.Mesh(
  new THREE.BoxGeometry(7.2, 5.2, 6.4),
  new THREE.MeshStandardMaterial({
    color: 0x4b1c72,
    roughness: 0.72
  })
);
arcadeBody.position.y = 2.6;
arcadeBody.castShadow = true;
arcadeBody.receiveShadow = true;
arcadeShop.add(arcadeBody);

// 建立深紫色四面屋頂。
const arcadeRoof = new THREE.Mesh(
  new THREE.ConeGeometry(5, 2.2, 4),
  new THREE.MeshStandardMaterial({
    color: 0x2d123f,
    roughness: 0.8
  })
);
arcadeRoof.position.y = 6.3;
arcadeRoof.rotation.y = Math.PI / 4;
arcadeRoof.castShadow = true;
arcadeRoof.receiveShadow = true;
arcadeShop.add(arcadeRoof);

// 建立門框，讓門更容易看見。
const doorFrame = new THREE.Mesh(
  new THREE.BoxGeometry(2.2, 3.7, 0.22),
  new THREE.MeshStandardMaterial({
    color: 0x24112f,
    roughness: 0.7
  })
);
doorFrame.position.set(0, 1.85, 3.27);
doorFrame.castShadow = true;
arcadeShop.add(doorFrame);

// 建立發光藍色門。
const arcadeDoor = new THREE.Mesh(
  new THREE.BoxGeometry(1.7, 3.1, 0.24),
  new THREE.MeshStandardMaterial({
    color: 0x10d7ff,
    emissive: 0x075c77,
    emissiveIntensity: 0.45,
    roughness: 0.5
  })
);
arcadeDoor.position.set(0, 1.65, 3.41);
arcadeDoor.castShadow = true;
arcadeShop.add(arcadeDoor);

// 建立黃色門把。
const doorHandle = new THREE.Mesh(
  new THREE.SphereGeometry(0.12, 16, 12),
  new THREE.MeshStandardMaterial({
    color: 0xffe45e,
    emissive: 0x806500,
    emissiveIntensity: 0.4
  })
);
doorHandle.position.set(0.55, 1.65, 3.56);
doorHandle.castShadow = true;
arcadeShop.add(doorHandle);

// 建立 CanvasTexture，畫出黑底與粉紅霓虹文字。
function createSignTexture() {
  // 建立 1024×256 的畫布。
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const context = canvas.getContext("2d");

  // 塗上黑色背景，並畫出粉紅色邊框。
  context.fillStyle = "#08030c";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = "#ff2bd6";
  context.lineWidth = 12;
  context.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

  // 設定霓虹粉紅文字與發光效果。
  context.fillStyle = "#ff2bd6";
  context.shadowColor = "#ff2bd6";
  context.shadowBlur = 28;
  context.font = "bold 82px sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";

  // 在畫布中央寫下招牌文字。
  context.fillText("GAME 電玩店", canvas.width / 2, canvas.height / 2);

  // 將畫布轉成 three.js 的 CanvasTexture。
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return texture;
}

// 建立招牌平面，並貼上 CanvasTexture。
const arcadeSign = new THREE.Mesh(
  new THREE.PlaneGeometry(5.6, 1.7),
  new THREE.MeshBasicMaterial({
    map: createSignTexture(),
    toneMapped: false
  })
);
arcadeSign.position.set(0, 6.85, 3.83);
arcadeShop.add(arcadeSign);

// 將電玩店放在十字路口旁。
arcadeShop.position.set(7, 0, -7);
scene.add(arcadeShop);
addCollisionBox(7, -7, 7.8, 7);

// 建立樹木：圓柱樹幹與球形樹冠組合而成。
function createTree(x, z, scale = 1) {
  // 用 Group 組合樹幹與樹冠。
  const tree = new THREE.Group();

  // 建立圓柱形樹幹。
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.58, 2.4, 12),
    new THREE.MeshStandardMaterial({
      color: 0x704227,
      roughness: 1
    })
  );
  trunk.position.y = 1.2;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  tree.add(trunk);

  // 建立球形樹冠。
  const crown = new THREE.Mesh(
    new THREE.SphereGeometry(1.7, 18, 14),
    new THREE.MeshStandardMaterial({
      color: 0x2f8f3a,
      roughness: 1
    })
  );
  crown.position.y = 3.25;
  crown.castShadow = true;
  crown.receiveShadow = true;
  tree.add(crown);

  // 設定樹的大小與位置。
  tree.scale.setScalar(scale);
  tree.position.set(x, 0, z);
  scene.add(tree);
}

// 放置 8 棵樹，並避開十字路口。
createTree(-15, -7, 1);
createTree(-15, 7, 0.9);
createTree(15, -7, 1.1);
createTree(15, 7, 1);
createTree(-7, 15, 0.95);
createTree(7, 15, 1.1);
createTree(-7, -15, 1);
createTree(7, -15, 0.9);

// 建立主角的 Group。
const character = new THREE.Group();

// 建立主角共用的身體材質。
const characterBodyMaterial = new THREE.MeshStandardMaterial({
  color: 0xffcc33,
  roughness: 0.75
});

// 建立主角身體。
const characterBody = new THREE.Mesh(
  new THREE.BoxGeometry(0.9, 1.2, 0.55),
  characterBodyMaterial
);
characterBody.position.y = 1.45;
characterBody.castShadow = true;
character.add(characterBody);

// 建立主角頭部。
const characterHead = new THREE.Mesh(
  new THREE.SphereGeometry(0.42, 18, 14),
  new THREE.MeshStandardMaterial({
    color: 0xffd6a5,
    roughness: 0.8
  })
);
characterHead.position.y = 2.55;
characterHead.castShadow = true;
character.add(characterHead);

// 建立四肢樞紐，讓手腳可以擺動。
function createLimb(parent, x, y, length, radius) {
  // 樞紐放在肩膀或髖部位置。
  const pivot = new THREE.Group();
  pivot.position.set(x, y, 0);

  // 圓柱形四肢向下延伸。
  const limb = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, length, 10),
    characterBodyMaterial
  );
  limb.position.y = -length / 2;
  limb.castShadow = true;
  pivot.add(limb);
  parent.add(pivot);
  return pivot;
}

// 建立左右手臂與左右腿。
const leftArm = createLimb(character, -0.55, 1.95, 1.05, 0.11);
const rightArm = createLimb(character, 0.55, 1.95, 1.05, 0.11);
const leftLeg = createLimb(character, -0.28, 0.9, 0.95, 0.14);
const rightLeg = createLimb(character, 0.28, 0.9, 0.95, 0.14);

// 設定主角初始位置。
character.position.set(0, 0, 0);
scene.add(character);

// 設定主角的碰撞半徑。
const characterRadius = 0.55;

// 判斷下一個位置是否撞到房子或草地邊界。
function isBlocked(x, z) {
  // 草地邊界是 ±20，主角中心不能超出。
  if (
    Math.abs(x) > 20 - characterRadius ||
    Math.abs(z) > 20 - characterRadius
  ) {
    return true;
  }

  // 檢查每個房子與電玩店的碰撞框。
  for (const box of collisionBoxes) {
    const isInsideX =
      x + characterRadius > box.x - box.width / 2 &&
      x - characterRadius < box.x + box.width / 2;
    const isInsideZ =
      z + characterRadius > box.z - box.depth / 2 &&
      z - characterRadius < box.z + box.depth / 2;

    if (isInsideX && isInsideZ) {
      return true;
    }
  }

  return false;
}

// 記錄目前按住的方向鍵與 WASD。
const pressedKeys = new Set();

// 按下方向鍵或 WASD 時，記錄按鍵並避免畫面捲動。
window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();

  // 保留原本按 T 打開測驗機的功能。
  if (key === "t") {
    openArcade(() => {
      console.log("已離開測驗機");
    });
    return;
  }

  // 支援方向鍵與 WASD。
  if (
    key === "arrowup" ||
    key === "arrowdown" ||
    key === "arrowleft" ||
    key === "arrowright" ||
    key === "w" ||
    key === "a" ||
    key === "s" ||
    key === "d"
  ) {
    pressedKeys.add(key);
    event.preventDefault();
  }
});

// 放開按鍵時，停止對應方向的移動。
window.addEventListener("keyup", (event) => {
  pressedKeys.delete(event.key.toLowerCase());
});

// 視窗失去焦點時，清除所有按鍵。
window.addEventListener("blur", () => {
  pressedKeys.clear();
});

// 記錄走路動畫時間與滑鼠移動狀態。
let walkTime = 0;
let mouseMoveActive = false;

// 嘗試移動主角，並在碰撞時保持原位置。
function tryMoveCharacter(moveX, moveZ, distance) {
  // 分別檢查 X 與 Z，讓主角撞牆時仍可沿牆滑動。
  const nextX = character.position.x + moveX * distance;
  if (!isBlocked(nextX, character.position.z)) {
    character.position.x = nextX;
  }

  const nextZ = character.position.z + moveZ * distance;
  if (!isBlocked(character.position.x, nextZ)) {
    character.position.z = nextZ;
  }
}

// 移動主角，並回傳是否正在走路。
function moveCharacter(delta) {
  // 依照按住的按鍵計算移動方向。
  let moveX = 0;
  let moveZ = 0;

  if (
    pressedKeys.has("arrowup") ||
    pressedKeys.has("w")
  ) {
    moveZ -= 1;
  }

  if (
    pressedKeys.has("arrowdown") ||
    pressedKeys.has("s")
  ) {
    moveZ += 1;
  }

  if (
    pressedKeys.has("arrowleft") ||
    pressedKeys.has("a")
  ) {
    moveX -= 1;
  }

  if (
    pressedKeys.has("arrowright") ||
    pressedKeys.has("d")
  ) {
    moveX += 1;
  }

  // 沒有按鍵時，主角不移動。
  if (moveX === 0 && moveZ === 0) {
    return false;
  }

  // 對角線移動也要保持相同速度。
  const length = Math.hypot(moveX, moveZ);
  moveX /= length;
  moveZ /= length;

  // 每秒移動 12 個單位。
  const distance = 12 * delta;

  // 呼叫共用移動函式，讓鍵盤與滑鼠使用相同碰撞規則。
  tryMoveCharacter(moveX, moveZ, distance);

  return true;
}

// 用滑鼠右鍵拖曳移動角色，方向會跟著攝影機角度調整。
function moveCharacterByMouse(deltaX, deltaY) {
  // 計算攝影機看向街區的水平前進方向。
  const forward = cameraTarget.clone().sub(camera.position);
  forward.y = 0;
  forward.normalize();

  // 用前進方向與世界 Y 軸算出攝影機的右方。
  const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0));
  right.normalize();

  // 水平拖曳往右移動角色，垂直拖曳往前或後移動角色。
  let moveX = right.x * deltaX - forward.x * deltaY;
  let moveZ = right.z * deltaX - forward.z * deltaY;
  const length = Math.hypot(moveX, moveZ);

  // 沒有拖曳距離時不移動。
  if (length === 0) {
    mouseMoveActive = false;
    return;
  }

  // 正規化方向，並依拖曳距離決定移動量。
  moveX /= length;
  moveZ /= length;
  const distance = Math.min(length * 0.025, 1);
  tryMoveCharacter(moveX, moveZ, distance);

  // 角色開始由滑鼠移動後，攝影機切換為跟隨模式。
  mouseMoveActive = true;
  hasMoved = true;
  cameraDistance = 18;
}

// 讓主角的手腳擺動，並加上走路時的上下彈跳。
function animateCharacter(delta, isMoving) {
  // 走路時累加動畫時間。
  if (isMoving) {
    walkTime += delta * 10;
  }

  // 取得左右手腳的擺動角度。
  const swing = isMoving ? Math.sin(walkTime) * 0.65 : 0;
  const lerpAmount = Math.min(1, delta * 12);

  // 左右腿與左右手臂向相反方向擺動。
  leftLeg.rotation.x = THREE.MathUtils.lerp(
    leftLeg.rotation.x,
    swing,
    lerpAmount
  );
  rightLeg.rotation.x = THREE.MathUtils.lerp(
    rightLeg.rotation.x,
    -swing,
    lerpAmount
  );
  leftArm.rotation.x = THREE.MathUtils.lerp(
    leftArm.rotation.x,
    -swing,
    lerpAmount
  );
  rightArm.rotation.x = THREE.MathUtils.lerp(
    rightArm.rotation.x,
    swing,
    lerpAmount
  );

  // 走路時讓主角上下彈跳。
  character.position.y = isMoving
    ? Math.abs(Math.sin(walkTime)) * 0.08
    : 0;
}

// 記錄相機是否已跟隨主角，以及軌道角度與距離。
let hasMoved = false;
let cameraYaw = Math.PI / 4;
let cameraPitch = Math.PI / 4;
let cameraDistance = 48;

// 相機目前看向的目標位置。
const cameraTarget = new THREE.Vector3(0, 0, 0);
const desiredCameraTarget = new THREE.Vector3(0, 0, 0);

// 更新相機：初始看整個街區，開始走後跟著主角。
function updateCamera(delta, isMoving) {
  // 鍵盤移動時，第一次切換為跟隨模式。
  if (isMoving && !hasMoved) {
    hasMoved = true;
    cameraDistance = 18;
  }

  // 未移動時看街區中心，移動後看主角胸口。
  if (hasMoved) {
    desiredCameraTarget.set(
      character.position.x,
      character.position.y + 1.2,
      character.position.z
    );
  } else {
    desiredCameraTarget.set(0, 0, 0);
  }

  // 平滑移動相機看向的目標，避免畫面突然跳動。
  cameraTarget.lerp(
    desiredCameraTarget,
    1 - Math.exp(-delta * 4)
  );

  // 用球面座標計算相機位置，讓滑鼠旋轉與縮放都能使用。
  const desiredPosition = new THREE.Vector3(
    cameraTarget.x +
      cameraDistance * Math.sin(cameraPitch) * Math.sin(cameraYaw),
    cameraTarget.y + cameraDistance * Math.cos(cameraPitch),
    cameraTarget.z +
      cameraDistance * Math.sin(cameraPitch) * Math.cos(cameraYaw)
  );

  // 平滑移動相機，並始終看向目前目標。
  camera.position.lerp(
    desiredPosition,
    1 - Math.exp(-delta * 8)
  );
  camera.lookAt(cameraTarget);
}

// 記錄滑鼠拖曳模式與上一個位置。
let pointerMode = null;
let lastPointerX = 0;
let lastPointerY = 0;

// 按下滑鼠時，左鍵旋轉攝影機，右鍵移動角色。
renderer.domElement.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 && event.button !== 2) {
    return;
  }

  pointerMode = event.button === 0 ? "orbit" : "move";
  lastPointerX = event.clientX;
  lastPointerY = event.clientY;
  renderer.domElement.setPointerCapture(event.pointerId);
  event.preventDefault();
});

// 拖曳滑鼠時，更新攝影機角度或角色位置。
renderer.domElement.addEventListener("pointermove", (event) => {
  if (!pointerMode) {
    return;
  }

  const deltaX = event.clientX - lastPointerX;
  const deltaY = event.clientY - lastPointerY;
  lastPointerX = event.clientX;
  lastPointerY = event.clientY;

  if (pointerMode === "orbit") {
    // 左鍵拖曳：左右轉動攝影機，上下調整俯角。
    cameraYaw -= deltaX * 0.008;
    cameraPitch = THREE.MathUtils.clamp(
      cameraPitch + deltaY * 0.006,
      0.25,
      1.45
    );
  } else {
    // 右鍵拖曳：依滑鼠上下左右方向移動角色。
    moveCharacterByMouse(deltaX, deltaY);
  }

  event.preventDefault();
});

// 放開滑鼠或取消拖曳時，結束目前模式。
function endPointerDrag(event) {
  pointerMode = null;
  mouseMoveActive = false;

  if (
    event &&
    renderer.domElement.hasPointerCapture(event.pointerId)
  ) {
    renderer.domElement.releasePointerCapture(event.pointerId);
  }
}
renderer.domElement.addEventListener("pointerup", endPointerDrag);
renderer.domElement.addEventListener("pointercancel", endPointerDrag);

// 禁止右鍵選單，讓右鍵拖曳能直接控制角色。
renderer.domElement.addEventListener("contextmenu", (event) => {
  event.preventDefault();
});

// 滾輪可以拉近或拉遠攝影機。
renderer.domElement.addEventListener("wheel", (event) => {
  cameraDistance = THREE.MathUtils.clamp(
    cameraDistance + event.deltaY * 0.03,
    12,
    80
  );
  event.preventDefault();
}, { passive: false });

// 視窗大小改變時，更新相機比例與繪圖器大小。
function handleResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener("resize", handleResize);

// 記錄上一幀時間，讓移動速度不受電腦效能影響。
let lastTime = 0;

// 持續更新主角、相機與畫面。
renderer.setAnimationLoop((time) => {
  // 換算每幀經過的秒數，並限制最大值避免跳太大。
  const delta = Math.min((time - lastTime) / 1000, 0.05);
  lastTime = time;

  // 更新主角移動與手腳動畫。
  const isMoving = moveCharacter(delta) || mouseMoveActive;
  animateCharacter(delta, isMoving);

  // 更新相機位置。
  updateCamera(delta, isMoving);

  // 繪製目前場景。
  renderer.render(scene, camera);
});
```
:::
::::

![貼圖_1]()

---

## 詢問AI_2

> 求助（三句話問題描述）｜結果：成功｜2026/12/14 10:58:05

:::success
```tex!
我在做一個 p5.js 教學網頁，遇到問題：

1. 我做了什麼：可能是攝影機都在45度地方
2. 我預期看到：攝影機的變動，容易讓操作者頭暈，請由你幫忙設計，不要讓操作者頭暈
3. 實際看到：操作起來順利好用

請先用白話說明可能的原因，再告訴我要改哪裡；如果需要改程式，請給完整的檔案內容。
```
:::

## 詢問後_程式碼_2
::::spoiler 按下顯示_程式碼_2
:::info
（這次沒有修改程式檔）
:::
::::

![貼圖_2]()

---

## 詢問AI_3

> 求助（三句話問題描述）｜結果：成功｜2026/12/14 10:59:48

:::success
```tex!
我在做一個 p5.js 教學網頁，遇到問題：

1. 我做了什麼：缺少利用滑鼠的互動
2. 我預期看到：滑鼠移到哪就可以讓角色移到哪個地方
3. 實際看到：操作起來順利好用

請先用白話說明可能的原因，再告訴我要改哪裡；如果需要改程式，請給完整的檔案內容。
```
:::

## 詢問後_程式碼_3
::::spoiler 按下顯示_程式碼_3
:::info
```javascript=
// main.js：建立 40×40 的 3D 小鎮、主角移動、滑鼠觀景與碰撞。
import * as THREE from "three";
import { openArcade } from "./arcade.js";

// 建立 3D 場景，並使用藍天作為背景。
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

// 建立斜上方觀看的透視相機。
const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

// 初始相機先放在斜上方，之後由滑鼠觀景程式控制。
camera.position.set(28, 28, 28);
camera.lookAt(0, 0, 0);

// 建立 WebGL 繪圖器，並讓畫面填滿視窗。
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.prepend(renderer.domElement);

// 加入環境光，讓所有物體都有基本亮度。
const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
scene.add(ambientLight);

// 加入太陽光，並設定它可以產生陰影。
const sunLight = new THREE.DirectionalLight(0xffe6b3, 2.4);
sunLight.position.set(18, 30, 18);
sunLight.castShadow = true;
sunLight.shadow.mapSize.width = 2048;
sunLight.shadow.mapSize.height = 2048;
sunLight.shadow.camera.left = -30;
sunLight.shadow.camera.right = 30;
sunLight.shadow.camera.top = 30;
sunLight.shadow.camera.bottom = -30;
sunLight.shadow.camera.near = 1;
sunLight.shadow.camera.far = 90;
sunLight.shadow.bias = -0.0005;
sunLight.shadow.camera.updateProjectionMatrix();
scene.add(sunLight);

// 建立 40×40 的草地，並讓草地接收影子。
const grass = new THREE.Mesh(
  new THREE.PlaneGeometry(40, 40),
  new THREE.MeshStandardMaterial({
    color: 0x64b84a,
    roughness: 1
  })
);
grass.rotation.x = -Math.PI / 2;
grass.receiveShadow = true;
scene.add(grass);

// 建立十字路口共用的灰色道路材質。
const roadMaterial = new THREE.MeshStandardMaterial({
  color: 0x777777,
  roughness: 0.9
});

// 建立橫向道路，長度為 40。
const horizontalRoad = new THREE.Mesh(
  new THREE.BoxGeometry(40, 0.12, 8),
  roadMaterial
);
horizontalRoad.position.y = 0.06;
horizontalRoad.receiveShadow = true;
scene.add(horizontalRoad);

// 建立縱向道路，長度為 40。
const verticalRoad = new THREE.Mesh(
  new THREE.BoxGeometry(8, 0.12, 40),
  roadMaterial
);
verticalRoad.position.y = 0.06;
verticalRoad.receiveShadow = true;
scene.add(verticalRoad);

// 記錄房子與電玩店的碰撞範圍。
const collisionBoxes = [];

// 把一個物體的碰撞範圍加入清單。
function addCollisionBox(x, z, width, depth) {
  collisionBoxes.push({ x, z, width, depth });
}

// 建立一般房子：方塊房身加四面 Cone 屋頂。
function createHouse(x, z, color) {
  // 用 Group 把房身與屋頂組合成一棟房子。
  const house = new THREE.Group();

  // 房身使用 BoxGeometry。
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(5, 3.5, 5),
    new THREE.MeshStandardMaterial({
      color,
      roughness: 0.8
    })
  );
  body.position.y = 1.75;
  body.castShadow = true;
  body.receiveShadow = true;
  house.add(body);

  // 屋頂使用四面 ConeGeometry。
  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(3.6, 2.5, 4),
    new THREE.MeshStandardMaterial({
      color: 0x5b4033,
      roughness: 0.9
    })
  );
  roof.position.y = 4.25;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  roof.receiveShadow = true;
  house.add(roof);

  // 設定房子位置，並記錄碰撞範圍。
  house.position.set(x, 0, z);
  scene.add(house);
  addCollisionBox(x, z, 5.6, 5.6);
}

// 建立四棟顏色不同的一般房子。
createHouse(-11, -11, 0xe85d75);
createHouse(11, -11, 0x4a90e2);
createHouse(-11, 11, 0xf2c94c);
createHouse(11, 11, 0x55c58a);

// 建立電玩店的 Group，讓店身、門與招牌一起移動。
const arcadeShop = new THREE.Group();

// 建立比較大的深紫色店身。
const arcadeBody = new THREE.Mesh(
  new THREE.BoxGeometry(7.2, 5.2, 6.4),
  new THREE.MeshStandardMaterial({
    color: 0x4b1c72,
    roughness: 0.72
  })
);
arcadeBody.position.y = 2.6;
arcadeBody.castShadow = true;
arcadeBody.receiveShadow = true;
arcadeShop.add(arcadeBody);

// 建立深紫色四面屋頂。
const arcadeRoof = new THREE.Mesh(
  new THREE.ConeGeometry(5, 2.2, 4),
  new THREE.MeshStandardMaterial({
    color: 0x2d123f,
    roughness: 0.8
  })
);
arcadeRoof.position.y = 6.3;
arcadeRoof.rotation.y = Math.PI / 4;
arcadeRoof.castShadow = true;
arcadeRoof.receiveShadow = true;
arcadeShop.add(arcadeRoof);

// 建立門框，讓門更容易看見。
const doorFrame = new THREE.Mesh(
  new THREE.BoxGeometry(2.2, 3.7, 0.22),
  new THREE.MeshStandardMaterial({
    color: 0x24112f,
    roughness: 0.7
  })
);
doorFrame.position.set(0, 1.85, 3.27);
doorFrame.castShadow = true;
arcadeShop.add(doorFrame);

// 建立發光藍色門。
const arcadeDoor = new THREE.Mesh(
  new THREE.BoxGeometry(1.7, 3.1, 0.24),
  new THREE.MeshStandardMaterial({
    color: 0x10d7ff,
    emissive: 0x075c77,
    emissiveIntensity: 0.45,
    roughness: 0.5
  })
);
arcadeDoor.position.set(0, 1.65, 3.41);
arcadeDoor.castShadow = true;
arcadeShop.add(arcadeDoor);

// 建立黃色門把。
const doorHandle = new THREE.Mesh(
  new THREE.SphereGeometry(0.12, 16, 12),
  new THREE.MeshStandardMaterial({
    color: 0xffe45e,
    emissive: 0x806500,
    emissiveIntensity: 0.4
  })
);
doorHandle.position.set(0.55, 1.65, 3.56);
doorHandle.castShadow = true;
arcadeShop.add(doorHandle);

// 建立 CanvasTexture，畫出黑底與粉紅霓虹文字。
function createSignTexture() {
  // 建立 1024×256 的畫布。
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const context = canvas.getContext("2d");

  // 塗上黑色背景，並畫出粉紅色邊框。
  context.fillStyle = "#08030c";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = "#ff2bd6";
  context.lineWidth = 12;
  context.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

  // 設定霓虹粉紅文字與發光效果。
  context.fillStyle = "#ff2bd6";
  context.shadowColor = "#ff2bd6";
  context.shadowBlur = 28;
  context.font = "bold 82px sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";

  // 在畫布中央寫下招牌文字。
  context.fillText("GAME 電玩店", canvas.width / 2, canvas.height / 2);

  // 將畫布轉成 three.js 的 CanvasTexture。
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return texture;
}

// 建立招牌平面，並貼上 CanvasTexture。
const arcadeSign = new THREE.Mesh(
  new THREE.PlaneGeometry(5.6, 1.7),
  new THREE.MeshBasicMaterial({
    map: createSignTexture(),
    toneMapped: false
  })
);
arcadeSign.position.set(0, 6.85, 3.83);
arcadeShop.add(arcadeSign);

// 將電玩店放在十字路口旁。
arcadeShop.position.set(7, 0, -7);
scene.add(arcadeShop);
addCollisionBox(7, -7, 7.8, 7);

// 建立樹木：圓柱樹幹與球形樹冠組合而成。
function createTree(x, z, scale = 1) {
  // 用 Group 組合樹幹與樹冠。
  const tree = new THREE.Group();

  // 建立圓柱形樹幹。
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.58, 2.4, 12),
    new THREE.MeshStandardMaterial({
      color: 0x704227,
      roughness: 1
    })
  );
  trunk.position.y = 1.2;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  tree.add(trunk);

  // 建立球形樹冠。
  const crown = new THREE.Mesh(
    new THREE.SphereGeometry(1.7, 18, 14),
    new THREE.MeshStandardMaterial({
      color: 0x2f8f3a,
      roughness: 1
    })
  );
  crown.position.y = 3.25;
  crown.castShadow = true;
  crown.receiveShadow = true;
  tree.add(crown);

  // 設定樹的大小與位置。
  tree.scale.setScalar(scale);
  tree.position.set(x, 0, z);
  scene.add(tree);
}

// 放置 8 棵樹，並避開十字路口。
createTree(-15, -7, 1);
createTree(-15, 7, 0.9);
createTree(15, -7, 1.1);
createTree(15, 7, 1);
createTree(-7, 15, 0.95);
createTree(7, 15, 1.1);
createTree(-7, -15, 1);
createTree(7, -15, 0.9);

// 建立主角的 Group。
const character = new THREE.Group();

// 建立主角共用的身體材質。
const characterBodyMaterial = new THREE.MeshStandardMaterial({
  color: 0xffcc33,
  roughness: 0.75
});

// 建立主角身體。
const characterBody = new THREE.Mesh(
  new THREE.BoxGeometry(0.9, 1.2, 0.55),
  characterBodyMaterial
);
characterBody.position.y = 1.45;
characterBody.castShadow = true;
character.add(characterBody);

// 建立主角頭部。
const characterHead = new THREE.Mesh(
  new THREE.SphereGeometry(0.42, 18, 14),
  new THREE.MeshStandardMaterial({
    color: 0xffd6a5,
    roughness: 0.8
  })
);
characterHead.position.y = 2.55;
characterHead.castShadow = true;
character.add(characterHead);

// 建立帽沿，讓角色可以清楚看到戴著帽子。
const hatBrim = new THREE.Mesh(
  new THREE.CylinderGeometry(0.55, 0.55, 0.09, 24),
  new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    roughness: 0.75
  })
);
hatBrim.position.y = 2.88;
hatBrim.castShadow = true;
character.add(hatBrim);

// 建立帽頂，與帽沿組合成一頂藍色帽子。
const hatCrown = new THREE.Mesh(
  new THREE.CylinderGeometry(0.34, 0.42, 0.34, 24),
  new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    roughness: 0.75
  })
);
hatCrown.position.y = 3.08;
hatCrown.castShadow = true;
character.add(hatCrown);

// 建立兩顆眼白，讓角色的臉更像人。
const eyeWhiteMaterial = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  roughness: 0.5
});
const eyePupilMaterial = new THREE.MeshStandardMaterial({
  color: 0x111111,
  roughness: 0.4
});

function createEye(x) {
  // 每一顆眼睛由白色眼球與黑色瞳孔組成。
  const eye = new THREE.Group();
  eye.position.set(x, 2.64, 0.37);

  const eyeWhite = new THREE.Mesh(
    new THREE.SphereGeometry(0.115, 16, 12),
    eyeWhiteMaterial
  );
  eyeWhite.scale.set(1, 1.25, 0.45);
  eye.add(eyeWhite);

  const pupil = new THREE.Mesh(
    new THREE.SphereGeometry(0.052, 14, 10),
    eyePupilMaterial
  );
  pupil.position.z = 0.055;
  eye.add(pupil);

  character.add(eye);
}

createEye(-0.14);
createEye(0.14);

// 建立鼻子與嘴巴，讓角色五官更完整。
const nose = new THREE.Mesh(
  new THREE.SphereGeometry(0.07, 12, 10),
  new THREE.MeshStandardMaterial({
    color: 0xe8a77b,
    roughness: 0.8
  })
);
nose.position.set(0, 2.49, 0.43);
nose.scale.set(0.7, 1, 0.8);
nose.castShadow = true;
character.add(nose);

const mouth = new THREE.Mesh(
  new THREE.BoxGeometry(0.22, 0.035, 0.035),
  new THREE.MeshStandardMaterial({
    color: 0x8a3b36,
    roughness: 0.8
  })
);
mouth.position.set(0, 2.34, 0.43);
mouth.castShadow = true;
character.add(mouth);

// 建立四肢樞紐，讓手腳可以擺動。
function createLimb(parent, x, y, length, radius) {
  // 樞紐放在肩膀或髖部位置。
  const pivot = new THREE.Group();
  pivot.position.set(x, y, 0);

  // 圓柱形四肢向下延伸。
  const limb = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, length, 10),
    characterBodyMaterial
  );
  limb.position.y = -length / 2;
  limb.castShadow = true;
  pivot.add(limb);
  parent.add(pivot);
  return pivot;
}

// 建立左右手臂與左右腿。
const leftArm = createLimb(character, -0.55, 1.95, 1.05, 0.11);
const rightArm = createLimb(character, 0.55, 1.95, 1.05, 0.11);
const leftLeg = createLimb(character, -0.28, 0.9, 0.95, 0.14);
const rightLeg = createLimb(character, 0.28, 0.9, 0.95, 0.14);

// 設定主角初始位置。
character.position.set(0, 0, 0);
scene.add(character);

// 設定主角的碰撞半徑。
const characterRadius = 0.55;

// 判斷下一個位置是否撞到房子或草地邊界。
function isBlocked(x, z) {
  // 草地邊界是 ±20，主角中心不能超出。
  if (
    Math.abs(x) > 20 - characterRadius ||
    Math.abs(z) > 20 - characterRadius
  ) {
    return true;
  }

  // 檢查每個房子與電玩店的碰撞框。
  for (const box of collisionBoxes) {
    const isInsideX =
      x + characterRadius > box.x - box.width / 2 &&
      x - characterRadius < box.x + box.width / 2;
    const isInsideZ =
      z + characterRadius > box.z - box.depth / 2 &&
      z - characterRadius < box.z + box.depth / 2;

    if (isInsideX && isInsideZ) {
      return true;
    }
  }

  return false;
}

// 記錄目前按住的方向鍵與 WASD。
const pressedKeys = new Set();

// 按下方向鍵或 WASD 時，記錄按鍵並避免畫面捲動。
window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();

  // 保留原本按 T 打開測驗機的功能。
  if (key === "t") {
    openArcade(() => {
      console.log("已離開測驗機");
    });
    return;
  }

  // 支援方向鍵與 WASD。
  if (
    key === "arrowup" ||
    key === "arrowdown" ||
    key === "arrowleft" ||
    key === "arrowright" ||
    key === "w" ||
    key === "a" ||
    key === "s" ||
    key === "d"
  ) {
    pressedKeys.add(key);
    event.preventDefault();
  }
});

// 放開按鍵時，停止對應方向的移動。
window.addEventListener("keyup", (event) => {
  pressedKeys.delete(event.key.toLowerCase());
});

// 視窗失去焦點時，清除所有按鍵。
window.addEventListener("blur", () => {
  pressedKeys.clear();
});

// 記錄走路動畫時間與滑鼠移動狀態。
let walkTime = 0;
let mouseMoveActive = false;
let mouseTargetActive = false;

// 建立滑鼠射線與地面目標，讓滑鼠位置可以變成 3D 座標。
const mouseRaycaster = new THREE.Raycaster();
const mouseNdc = new THREE.Vector2();
const mouseTarget = new THREE.Vector3();

// 嘗試移動主角，並在碰撞時保持原位置。
function tryMoveCharacter(moveX, moveZ, distance) {
  // 分別檢查 X 與 Z，讓主角撞牆時仍可沿牆滑動。
  const nextX = character.position.x + moveX * distance;
  if (!isBlocked(nextX, character.position.z)) {
    character.position.x = nextX;
  }

  const nextZ = character.position.z + moveZ * distance;
  if (!isBlocked(character.position.x, nextZ)) {
    character.position.z = nextZ;
  }
}

// 移動主角，並回傳是否正在走路。
function moveCharacter(delta) {
  // 依照按住的按鍵計算前後與左右的輸入。
  let forwardInput = 0;
  let rightInput = 0;

  if (
    pressedKeys.has("arrowup") ||
    pressedKeys.has("w")
  ) {
    forwardInput += 1;
  }

  if (
    pressedKeys.has("arrowdown") ||
    pressedKeys.has("s")
  ) {
    forwardInput -= 1;
  }

  if (
    pressedKeys.has("arrowleft") ||
    pressedKeys.has("a")
  ) {
    rightInput -= 1;
  }

  if (
    pressedKeys.has("arrowright") ||
    pressedKeys.has("d")
  ) {
    rightInput += 1;
  }

  // 沒有按鍵時，主角不移動。
  if (forwardInput === 0 && rightInput === 0) {
    return false;
  }

  // 取得攝影機指向角色的水平前進方向。
  const cameraForward = cameraTarget.clone().sub(camera.position);
  cameraForward.y = 0;
  cameraForward.normalize();

  // 取得攝影機右方，讓 A／D 真的代表畫面左／右。
  const cameraRight = new THREE.Vector3()
    .crossVectors(cameraForward, new THREE.Vector3(0, 1, 0))
    .normalize();

  // 結合前後與左右輸入，得到世界座標的移動方向。
  let moveX =
    cameraForward.x * forwardInput +
    cameraRight.x * rightInput;
  let moveZ =
    cameraForward.z * forwardInput +
    cameraRight.z * rightInput;

  // 對角線移動也要保持相同速度。
  const length = Math.hypot(moveX, moveZ);
  moveX /= length;
  moveZ /= length;

  // 角色轉向移動方向，讓臉與前進方向一致。
  character.rotation.y = Math.atan2(moveX, moveZ);

  // 攝影機先設定目標角度，實際角度會在下一幀慢慢轉過去。
  cameraYawTarget = normalizeAngle(
    character.rotation.y + Math.PI + Math.PI / 4
  );

  // 每秒移動 12 個單位。
  const distance = 12 * delta;

  // 呼叫共用移動函式，讓鍵盤與滑鼠使用相同碰撞規則。
  tryMoveCharacter(moveX, moveZ, distance);

  return true;
}

// 用滑鼠右鍵拖曳移動角色，方向會跟著攝影機角度調整。
function moveCharacterByMouse(deltaX, deltaY) {
  // 計算攝影機看向街區的水平前進方向。
  const forward = cameraTarget.clone().sub(camera.position);
  forward.y = 0;
  forward.normalize();

  // 用前進方向與世界 Y 軸算出攝影機的右方。
  const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0));
  right.normalize();

  // 水平拖曳往右移動角色，垂直拖曳往前或後移動角色。
  let moveX = right.x * deltaX - forward.x * deltaY;
  let moveZ = right.z * deltaX - forward.z * deltaY;
  const length = Math.hypot(moveX, moveZ);

  // 沒有拖曳距離時不移動。
  if (length === 0) {
    mouseMoveActive = false;
    return;
  }

  // 正規化方向，並依拖曳距離決定移動量。
  moveX /= length;
  moveZ /= length;
  const distance = Math.min(length * 0.025, 1);
  tryMoveCharacter(moveX, moveZ, distance);

  // 滑鼠移動時也讓角色轉向，並讓攝影機保持在後方 45 度。
  character.rotation.y = Math.atan2(moveX, moveZ);
  cameraYawTarget = normalizeAngle(
    character.rotation.y + Math.PI + Math.PI / 4
  );

  // 角色開始由滑鼠移動後，攝影機切換為跟隨模式。
  mouseMoveActive = true;
  hasMoved = true;
  cameraDistanceTarget = 18;
}

// 把滑鼠位置射到草地上，取得角色要走向的地面座標。
function updateMouseTarget(event) {
  // 依畫布實際大小，把滑鼠位置轉成 NDC座標。
  const rect = renderer.domElement.getBoundingClientRect();
  mouseNdc.x =
    ((event.clientX - rect.left) / rect.width) * 2 - 1;
  mouseNdc.y =
    -((event.clientY - rect.top) / rect.height) * 2 + 1;

  // 從攝影機射出一條射線，並只檢查草地。
  mouseRaycaster.setFromCamera(mouseNdc, camera);
  const intersections = mouseRaycaster.intersectObject(grass, false);

  // 射線有碰到草地時，記錄目標位置並開始移動。
  if (intersections.length > 0) {
    mouseTarget.copy(intersections[0].point);
    mouseTargetActive = true;
  } else {
    mouseTargetActive = false;
  }
}

// 讓角色持續走向滑鼠目前指到的草地位置。
function moveCharacterTowardMouseTarget(delta) {
  // 沒有有效目標時，不移動角色。
  if (!mouseTargetActive) {
    return false;
  }

  // 計算角色與滑鼠目標之間的水平距離。
  const deltaX = mouseTarget.x - character.position.x;
  const deltaZ = mouseTarget.z - character.position.z;
  const distanceToTarget = Math.hypot(deltaX, deltaZ);

  // 已經靠近目標時停止，避免角色在目標點附近抖動。
  if (distanceToTarget < 0.45) {
    mouseTargetActive = false;
    return false;
  }

  // 正規化移動方向，並以每秒 8 個單位走向目標。
  const moveX = deltaX / distanceToTarget;
  const moveZ = deltaZ / distanceToTarget;
  tryMoveCharacter(moveX, moveZ, 8 * delta);

  // 角色轉向目標，攝影機保持在後方 45 度。
  character.rotation.y = Math.atan2(moveX, moveZ);
  cameraYawTarget = normalizeAngle(
    character.rotation.y + Math.PI + Math.PI / 4
  );
  cameraDistanceTarget = 18;

  return true;
}

// 讓主角的手腳擺動，並加上走路時的上下彈跳。
function animateCharacter(delta, isMoving) {
  // 走路時累加動畫時間。
  if (isMoving) {
    walkTime += delta * 10;
  }

  // 取得左右手腳的擺動角度。
  const swing = isMoving ? Math.sin(walkTime) * 0.65 : 0;
  const lerpAmount = Math.min(1, delta * 12);

  // 左右腿與左右手臂向相反方向擺動。
  leftLeg.rotation.x = THREE.MathUtils.lerp(
    leftLeg.rotation.x,
    swing,
    lerpAmount
  );
  rightLeg.rotation.x = THREE.MathUtils.lerp(
    rightLeg.rotation.x,
    -swing,
    lerpAmount
  );
  leftArm.rotation.x = THREE.MathUtils.lerp(
    leftArm.rotation.x,
    -swing,
    lerpAmount
  );
  rightArm.rotation.x = THREE.MathUtils.lerp(
    rightArm.rotation.x,
    swing,
    lerpAmount
  );

  // 走路時讓主角上下彈跳。
  character.position.y = isMoving
    ? Math.abs(Math.sin(walkTime)) * 0.08
    : 0;
}

// 記錄相機是否已跟隨主角，以及實際角度與目標角度。
let hasMoved = false;
let cameraYaw = 5 * Math.PI / 4;
let cameraYawTarget = 5 * Math.PI / 4;
let cameraPitch = Math.PI / 4;
let cameraPitchTarget = Math.PI / 4;
let cameraDistance = 48;
let cameraDistanceTarget = 48;

// 把角度轉成 0 到 2π 之間，方便攝影機持續跟隨。
function normalizeAngle(angle) {
  return (angle + Math.PI * 2) % (Math.PI * 2);
}

// 計算兩個角度間最短的轉動差，避免從 359 度突然跳到 1 度。
function shortestAngleDifference(from, to) {
  let difference = (to - from + Math.PI) % (Math.PI * 2) - Math.PI;
  if (difference < -Math.PI) {
    difference += Math.PI * 2;
  }
  return difference;
}

// 相機目前看向的目標位置。
const cameraTarget = new THREE.Vector3(0, 0, 0);
const desiredCameraTarget = new THREE.Vector3(0, 0, 0);

// 更新相機：初始看整個街區，開始走後跟著主角。
function updateCamera(delta, isMoving) {
  // 鍵盤移動時，第一次切換為跟隨模式。
  if (isMoving && !hasMoved) {
    hasMoved = true;
    cameraDistanceTarget = 18;
  }

  // 未移動時看街區中心，移動後看主角胸口。
  if (hasMoved) {
    desiredCameraTarget.set(
      character.position.x,
      character.position.y + 1.2,
      character.position.z
    );
  } else {
    desiredCameraTarget.set(0, 0, 0);
  }

  // 平滑移動相機看向的目標，避免畫面突然跳動。
  cameraTarget.lerp(
    desiredCameraTarget,
    1 - Math.exp(-delta * 4)
  );

  // 用最短角度差慢慢轉向目標，避免攝影機突然翻轉。
  cameraYaw +=
    shortestAngleDifference(cameraYaw, cameraYawTarget) *
    (1 - Math.exp(-delta * 3));

  //俯角也慢慢靠近目標，避免上下畫面突然抖動。
  cameraPitch = THREE.MathUtils.lerp(
    cameraPitch,
    cameraPitchTarget,
    1 - Math.exp(-delta * 4)
  );

  // 拉近或拉遠也使用平滑追蹤，減少縮放造成的暈眩。
  cameraDistance = THREE.MathUtils.lerp(
    cameraDistance,
    cameraDistanceTarget,
    1 - Math.exp(-delta * 5)
  );

  // 用球面座標計算相機位置，讓滑鼠旋轉與縮放都能使用。
  const desiredPosition = new THREE.Vector3(
    cameraTarget.x +
      cameraDistance * Math.sin(cameraPitch) * Math.sin(cameraYaw),
    cameraTarget.y + cameraDistance * Math.cos(cameraPitch),
    cameraTarget.z +
      cameraDistance * Math.sin(cameraPitch) * Math.cos(cameraYaw)
  );

  // 平滑移動相機，並始終看向目前目標。
  camera.position.lerp(
    desiredPosition,
    1 - Math.exp(-delta * 8)
  );
  camera.lookAt(cameraTarget);
}

// 記錄滑鼠拖曳模式與上一個位置。
let pointerMode = null;
let lastPointerX = 0;
let lastPointerY = 0;

// 按下滑鼠時，左鍵旋轉攝影機，右鍵移動角色。
renderer.domElement.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 && event.button !== 2) {
    return;
  }

  pointerMode = event.button === 0 ? "orbit" : "move";
  mouseTargetActive = false;
  lastPointerX = event.clientX;
  lastPointerY = event.clientY;
  renderer.domElement.setPointerCapture(event.pointerId);
  event.preventDefault();
});

// 拖曳滑鼠時，更新攝影機角度或角色位置。
renderer.domElement.addEventListener("pointermove", (event) => {
  // 沒有按住滑鼠時，把滑鼠位置設為角色的移動目標。
  if (!pointerMode) {
    updateMouseTarget(event);
    return;
  }

  const deltaX = event.clientX - lastPointerX;
  const deltaY = event.clientY - lastPointerY;
  lastPointerX = event.clientX;
  lastPointerY = event.clientY;

  if (pointerMode === "orbit") {
    // 左鍵拖曳：左右轉動攝影機，俯角限制在舒適範圍。
    cameraYawTarget = normalizeAngle(
      cameraYawTarget - deltaX * 0.008
    );
    cameraPitchTarget = THREE.MathUtils.clamp(
      cameraPitchTarget + deltaY * 0.006,
      Math.PI / 5,
      Math.PI / 3
    );
  } else {
    // 右鍵拖曳：依滑鼠上下左右方向移動角色。
    moveCharacterByMouse(deltaX, deltaY);
  }

  event.preventDefault();
});

// 放開滑鼠或取消拖曳時，結束目前模式。
function endPointerDrag(event) {
  pointerMode = null;
  mouseMoveActive = false;

  if (
    event &&
    renderer.domElement.hasPointerCapture(event.pointerId)
  ) {
    renderer.domElement.releasePointerCapture(event.pointerId);
  }
}
renderer.domElement.addEventListener("pointerup", endPointerDrag);
renderer.domElement.addEventListener("pointercancel", endPointerDrag);

// 滑鼠離開畫布時，停止追蹤目標。
renderer.domElement.addEventListener("pointerleave", () => {
  if (!pointerMode) {
    mouseTargetActive = false;
  }
});

// 禁止右鍵選單，讓右鍵拖曳能直接控制角色。
renderer.domElement.addEventListener("contextmenu", (event) => {
  event.preventDefault();
});

// 滾輪可以拉近或拉遠攝影機。
renderer.domElement.addEventListener("wheel", (event) => {
  cameraDistanceTarget = THREE.MathUtils.clamp(
    cameraDistanceTarget + event.deltaY * 0.03,
    12,
    80
  );
  event.preventDefault();
}, { passive: false });

// 視窗大小改變時，更新相機比例與繪圖器大小。
function handleResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener("resize", handleResize);

// 記錄上一幀時間，讓移動速度不受電腦效能影響。
let lastTime = 0;

// 持續更新主角、相機與畫面。
renderer.setAnimationLoop((time) => {
  // 換算每幀經過的秒數，並限制最大值避免跳太大。
  const delta = Math.min((time - lastTime) / 1000, 0.05);
  lastTime = time;

  // 更新主角移動與手腳動畫。
  const keyboardMoving = moveCharacter(delta);
  const mouseTargetMoving =
    !keyboardMoving &&
    !mouseMoveActive &&
    moveCharacterTowardMouseTarget(delta);
  const isMoving =
    keyboardMoving || mouseMoveActive || mouseTargetMoving;
  animateCharacter(delta, isMoving);

  // 更新相機位置。
  updateCamera(delta, isMoving);

  // 繪製目前場景。
  renderer.render(scene, camera);
});
```
:::
::::

![貼圖_3]()

---

## 詢問AI_4

> 求助（三句話問題描述）｜結果：成功｜2026/12/14 11:01:49

:::success
```tex!
我在做一個 p5.js 教學網頁，遇到問題：

1. 我做了什麼：缺少利用滑鼠的互動，整個都在轉動，應該不是滑鼠移到哪到哪
2. 我預期看到：滑鼠按下到哪，就可以讓角色移到哪個地方
3. 實際看到：操作起來順利好用

請先用白話說明可能的原因，再告訴我要改哪裡；如果需要改程式，請給完整的檔案內容。
```
:::

## 詢問後_程式碼_4
::::spoiler 按下顯示_程式碼_4
:::info
```javascript=
// main.js：建立 40×40 的 3D 小鎮、主角移動、滑鼠觀景與碰撞。
import * as THREE from "three";
import { openArcade } from "./arcade.js";

// 建立 3D 場景，並使用藍天作為背景。
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

// 建立斜上方觀看的透視相機。
const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

// 初始相機先放在斜上方，之後由滑鼠觀景程式控制。
camera.position.set(28, 28, 28);
camera.lookAt(0, 0, 0);

// 建立 WebGL 繪圖器，並讓畫面填滿視窗。
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.prepend(renderer.domElement);

// 加入環境光，讓所有物體都有基本亮度。
const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
scene.add(ambientLight);

// 加入太陽光，並設定它可以產生陰影。
const sunLight = new THREE.DirectionalLight(0xffe6b3, 2.4);
sunLight.position.set(18, 30, 18);
sunLight.castShadow = true;
sunLight.shadow.mapSize.width = 2048;
sunLight.shadow.mapSize.height = 2048;
sunLight.shadow.camera.left = -30;
sunLight.shadow.camera.right = 30;
sunLight.shadow.camera.top = 30;
sunLight.shadow.camera.bottom = -30;
sunLight.shadow.camera.near = 1;
sunLight.shadow.camera.far = 90;
sunLight.shadow.bias = -0.0005;
sunLight.shadow.camera.updateProjectionMatrix();
scene.add(sunLight);

// 建立 40×40 的草地，並讓草地接收影子。
const grass = new THREE.Mesh(
  new THREE.PlaneGeometry(40, 40),
  new THREE.MeshStandardMaterial({
    color: 0x64b84a,
    roughness: 1
  })
);
grass.rotation.x = -Math.PI / 2;
grass.receiveShadow = true;
scene.add(grass);

// 建立十字路口共用的灰色道路材質。
const roadMaterial = new THREE.MeshStandardMaterial({
  color: 0x777777,
  roughness: 0.9
});

// 建立橫向道路，長度為 40。
const horizontalRoad = new THREE.Mesh(
  new THREE.BoxGeometry(40, 0.12, 8),
  roadMaterial
);
horizontalRoad.position.y = 0.06;
horizontalRoad.receiveShadow = true;
scene.add(horizontalRoad);

// 建立縱向道路，長度為 40。
const verticalRoad = new THREE.Mesh(
  new THREE.BoxGeometry(8, 0.12, 40),
  roadMaterial
);
verticalRoad.position.y = 0.06;
verticalRoad.receiveShadow = true;
scene.add(verticalRoad);

// 記錄房子與電玩店的碰撞範圍。
const collisionBoxes = [];

// 把一個物體的碰撞範圍加入清單。
function addCollisionBox(x, z, width, depth) {
  collisionBoxes.push({ x, z, width, depth });
}

// 建立一般房子：方塊房身加四面 Cone 屋頂。
function createHouse(x, z, color) {
  // 用 Group 把房身與屋頂組合成一棟房子。
  const house = new THREE.Group();

  // 房身使用 BoxGeometry。
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(5, 3.5, 5),
    new THREE.MeshStandardMaterial({
      color,
      roughness: 0.8
    })
  );
  body.position.y = 1.75;
  body.castShadow = true;
  body.receiveShadow = true;
  house.add(body);

  // 屋頂使用四面 ConeGeometry。
  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(3.6, 2.5, 4),
    new THREE.MeshStandardMaterial({
      color: 0x5b4033,
      roughness: 0.9
    })
  );
  roof.position.y = 4.25;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  roof.receiveShadow = true;
  house.add(roof);

  // 設定房子位置，並記錄碰撞範圍。
  house.position.set(x, 0, z);
  scene.add(house);
  addCollisionBox(x, z, 5.6, 5.6);
}

// 建立四棟顏色不同的一般房子。
createHouse(-11, -11, 0xe85d75);
createHouse(11, -11, 0x4a90e2);
createHouse(-11, 11, 0xf2c94c);
createHouse(11, 11, 0x55c58a);

// 建立電玩店的 Group，讓店身、門與招牌一起移動。
const arcadeShop = new THREE.Group();

// 建立比較大的深紫色店身。
const arcadeBody = new THREE.Mesh(
  new THREE.BoxGeometry(7.2, 5.2, 6.4),
  new THREE.MeshStandardMaterial({
    color: 0x4b1c72,
    roughness: 0.72
  })
);
arcadeBody.position.y = 2.6;
arcadeBody.castShadow = true;
arcadeBody.receiveShadow = true;
arcadeShop.add(arcadeBody);

// 建立深紫色四面屋頂。
const arcadeRoof = new THREE.Mesh(
  new THREE.ConeGeometry(5, 2.2, 4),
  new THREE.MeshStandardMaterial({
    color: 0x2d123f,
    roughness: 0.8
  })
);
arcadeRoof.position.y = 6.3;
arcadeRoof.rotation.y = Math.PI / 4;
arcadeRoof.castShadow = true;
arcadeRoof.receiveShadow = true;
arcadeShop.add(arcadeRoof);

// 建立門框，讓門更容易看見。
const doorFrame = new THREE.Mesh(
  new THREE.BoxGeometry(2.2, 3.7, 0.22),
  new THREE.MeshStandardMaterial({
    color: 0x24112f,
    roughness: 0.7
  })
);
doorFrame.position.set(0, 1.85, 3.27);
doorFrame.castShadow = true;
arcadeShop.add(doorFrame);

// 建立發光藍色門。
const arcadeDoor = new THREE.Mesh(
  new THREE.BoxGeometry(1.7, 3.1, 0.24),
  new THREE.MeshStandardMaterial({
    color: 0x10d7ff,
    emissive: 0x075c77,
    emissiveIntensity: 0.45,
    roughness: 0.5
  })
);
arcadeDoor.position.set(0, 1.65, 3.41);
arcadeDoor.castShadow = true;
arcadeShop.add(arcadeDoor);

// 建立黃色門把。
const doorHandle = new THREE.Mesh(
  new THREE.SphereGeometry(0.12, 16, 12),
  new THREE.MeshStandardMaterial({
    color: 0xffe45e,
    emissive: 0x806500,
    emissiveIntensity: 0.4
  })
);
doorHandle.position.set(0.55, 1.65, 3.56);
doorHandle.castShadow = true;
arcadeShop.add(doorHandle);

// 建立 CanvasTexture，畫出黑底與粉紅霓虹文字。
function createSignTexture() {
  // 建立 1024×256 的畫布。
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const context = canvas.getContext("2d");

  // 塗上黑色背景，並畫出粉紅色邊框。
  context.fillStyle = "#08030c";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = "#ff2bd6";
  context.lineWidth = 12;
  context.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

  // 設定霓虹粉紅文字與發光效果。
  context.fillStyle = "#ff2bd6";
  context.shadowColor = "#ff2bd6";
  context.shadowBlur = 28;
  context.font = "bold 82px sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";

  // 在畫布中央寫下招牌文字。
  context.fillText("GAME 電玩店", canvas.width / 2, canvas.height / 2);

  // 將畫布轉成 three.js 的 CanvasTexture。
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return texture;
}

// 建立招牌平面，並貼上 CanvasTexture。
const arcadeSign = new THREE.Mesh(
  new THREE.PlaneGeometry(5.6, 1.7),
  new THREE.MeshBasicMaterial({
    map: createSignTexture(),
    toneMapped: false
  })
);
arcadeSign.position.set(0, 6.85, 3.83);
arcadeShop.add(arcadeSign);

// 將電玩店放在十字路口旁。
arcadeShop.position.set(7, 0, -7);
scene.add(arcadeShop);
addCollisionBox(7, -7, 7.8, 7);

// 建立樹木：圓柱樹幹與球形樹冠組合而成。
function createTree(x, z, scale = 1) {
  // 用 Group 組合樹幹與樹冠。
  const tree = new THREE.Group();

  // 建立圓柱形樹幹。
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.58, 2.4, 12),
    new THREE.MeshStandardMaterial({
      color: 0x704227,
      roughness: 1
    })
  );
  trunk.position.y = 1.2;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  tree.add(trunk);

  // 建立球形樹冠。
  const crown = new THREE.Mesh(
    new THREE.SphereGeometry(1.7, 18, 14),
    new THREE.MeshStandardMaterial({
      color: 0x2f8f3a,
      roughness: 1
    })
  );
  crown.position.y = 3.25;
  crown.castShadow = true;
  crown.receiveShadow = true;
  tree.add(crown);

  // 設定樹的大小與位置。
  tree.scale.setScalar(scale);
  tree.position.set(x, 0, z);
  scene.add(tree);
}

// 放置 8 棵樹，並避開十字路口。
createTree(-15, -7, 1);
createTree(-15, 7, 0.9);
createTree(15, -7, 1.1);
createTree(15, 7, 1);
createTree(-7, 15, 0.95);
createTree(7, 15, 1.1);
createTree(-7, -15, 1);
createTree(7, -15, 0.9);

// 建立主角的 Group。
const character = new THREE.Group();

// 建立主角共用的身體材質。
const characterBodyMaterial = new THREE.MeshStandardMaterial({
  color: 0xffcc33,
  roughness: 0.75
});

// 建立主角身體。
const characterBody = new THREE.Mesh(
  new THREE.BoxGeometry(0.9, 1.2, 0.55),
  characterBodyMaterial
);
characterBody.position.y = 1.45;
characterBody.castShadow = true;
character.add(characterBody);

// 建立主角頭部。
const characterHead = new THREE.Mesh(
  new THREE.SphereGeometry(0.42, 18, 14),
  new THREE.MeshStandardMaterial({
    color: 0xffd6a5,
    roughness: 0.8
  })
);
characterHead.position.y = 2.55;
characterHead.castShadow = true;
character.add(characterHead);

// 建立帽沿，讓角色可以清楚看到戴著帽子。
const hatBrim = new THREE.Mesh(
  new THREE.CylinderGeometry(0.55, 0.55, 0.09, 24),
  new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    roughness: 0.75
  })
);
hatBrim.position.y = 2.88;
hatBrim.castShadow = true;
character.add(hatBrim);

// 建立帽頂，與帽沿組合成一頂藍色帽子。
const hatCrown = new THREE.Mesh(
  new THREE.CylinderGeometry(0.34, 0.42, 0.34, 24),
  new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    roughness: 0.75
  })
);
hatCrown.position.y = 3.08;
hatCrown.castShadow = true;
character.add(hatCrown);

// 建立兩顆眼白，讓角色的臉更像人。
const eyeWhiteMaterial = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  roughness: 0.5
});
const eyePupilMaterial = new THREE.MeshStandardMaterial({
  color: 0x111111,
  roughness: 0.4
});

function createEye(x) {
  // 每一顆眼睛由白色眼球與黑色瞳孔組成。
  const eye = new THREE.Group();
  eye.position.set(x, 2.64, 0.37);

  const eyeWhite = new THREE.Mesh(
    new THREE.SphereGeometry(0.115, 16, 12),
    eyeWhiteMaterial
  );
  eyeWhite.scale.set(1, 1.25, 0.45);
  eye.add(eyeWhite);

  const pupil = new THREE.Mesh(
    new THREE.SphereGeometry(0.052, 14, 10),
    eyePupilMaterial
  );
  pupil.position.z = 0.055;
  eye.add(pupil);

  character.add(eye);
}

createEye(-0.14);
createEye(0.14);

// 建立鼻子與嘴巴，讓角色五官更完整。
const nose = new THREE.Mesh(
  new THREE.SphereGeometry(0.07, 12, 10),
  new THREE.MeshStandardMaterial({
    color: 0xe8a77b,
    roughness: 0.8
  })
);
nose.position.set(0, 2.49, 0.43);
nose.scale.set(0.7, 1, 0.8);
nose.castShadow = true;
character.add(nose);

const mouth = new THREE.Mesh(
  new THREE.BoxGeometry(0.22, 0.035, 0.035),
  new THREE.MeshStandardMaterial({
    color: 0x8a3b36,
    roughness: 0.8
  })
);
mouth.position.set(0, 2.34, 0.43);
mouth.castShadow = true;
character.add(mouth);

// 建立四肢樞紐，讓手腳可以擺動。
function createLimb(parent, x, y, length, radius) {
  // 樞紐放在肩膀或髖部位置。
  const pivot = new THREE.Group();
  pivot.position.set(x, y, 0);

  // 圓柱形四肢向下延伸。
  const limb = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, length, 10),
    characterBodyMaterial
  );
  limb.position.y = -length / 2;
  limb.castShadow = true;
  pivot.add(limb);
  parent.add(pivot);
  return pivot;
}

// 建立左右手臂與左右腿。
const leftArm = createLimb(character, -0.55, 1.95, 1.05, 0.11);
const rightArm = createLimb(character, 0.55, 1.95, 1.05, 0.11);
const leftLeg = createLimb(character, -0.28, 0.9, 0.95, 0.14);
const rightLeg = createLimb(character, 0.28, 0.9, 0.95, 0.14);

// 設定主角初始位置。
character.position.set(0, 0, 0);
scene.add(character);

// 設定主角的碰撞半徑。
const characterRadius = 0.55;

// 判斷下一個位置是否撞到房子或草地邊界。
function isBlocked(x, z) {
  // 草地邊界是 ±20，主角中心不能超出。
  if (
    Math.abs(x) > 20 - characterRadius ||
    Math.abs(z) > 20 - characterRadius
  ) {
    return true;
  }

  // 檢查每個房子與電玩店的碰撞框。
  for (const box of collisionBoxes) {
    const isInsideX =
      x + characterRadius > box.x - box.width / 2 &&
      x - characterRadius < box.x + box.width / 2;
    const isInsideZ =
      z + characterRadius > box.z - box.depth / 2 &&
      z - characterRadius < box.z + box.depth / 2;

    if (isInsideX && isInsideZ) {
      return true;
    }
  }

  return false;
}

// 記錄目前按住的方向鍵與 WASD。
const pressedKeys = new Set();

// 按下方向鍵或 WASD 時，記錄按鍵並避免畫面捲動。
window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();

  // 保留原本按 T 打開測驗機的功能。
  if (key === "t") {
    openArcade(() => {
      console.log("已離開測驗機");
    });
    return;
  }

  // 支援方向鍵與 WASD。
  if (
    key === "arrowup" ||
    key === "arrowdown" ||
    key === "arrowleft" ||
    key === "arrowright" ||
    key === "w" ||
    key === "a" ||
    key === "s" ||
    key === "d"
  ) {
    pressedKeys.add(key);
    event.preventDefault();
  }
});

// 放開按鍵時，停止對應方向的移動。
window.addEventListener("keyup", (event) => {
  pressedKeys.delete(event.key.toLowerCase());
});

// 視窗失去焦點時，清除所有按鍵。
window.addEventListener("blur", () => {
  pressedKeys.clear();
});

// 記錄走路動畫時間與滑鼠移動狀態。
let walkTime = 0;
let mouseTargetActive = false;

// 建立滑鼠射線與地面目標，讓滑鼠位置可以變成 3D 座標。
const mouseRaycaster = new THREE.Raycaster();
const mouseNdc = new THREE.Vector2();
const mouseTarget = new THREE.Vector3();

// 嘗試移動主角，並在碰撞時保持原位置。
function tryMoveCharacter(moveX, moveZ, distance) {
  // 分別檢查 X 與 Z，讓主角撞牆時仍可沿牆滑動。
  const nextX = character.position.x + moveX * distance;
  if (!isBlocked(nextX, character.position.z)) {
    character.position.x = nextX;
  }

  const nextZ = character.position.z + moveZ * distance;
  if (!isBlocked(character.position.x, nextZ)) {
    character.position.z = nextZ;
  }
}

// 移動主角，並回傳是否正在走路。
function moveCharacter(delta) {
  // 依照按住的按鍵計算前後與左右的輸入。
  let forwardInput = 0;
  let rightInput = 0;

  if (
    pressedKeys.has("arrowup") ||
    pressedKeys.has("w")
  ) {
    forwardInput += 1;
  }

  if (
    pressedKeys.has("arrowdown") ||
    pressedKeys.has("s")
  ) {
    forwardInput -= 1;
  }

  if (
    pressedKeys.has("arrowleft") ||
    pressedKeys.has("a")
  ) {
    rightInput -= 1;
  }

  if (
    pressedKeys.has("arrowright") ||
    pressedKeys.has("d")
  ) {
    rightInput += 1;
  }

  // 沒有按鍵時，主角不移動。
  if (forwardInput === 0 && rightInput === 0) {
    return false;
  }

  // 取得攝影機指向角色的水平前進方向。
  const cameraForward = cameraTarget.clone().sub(camera.position);
  cameraForward.y = 0;
  cameraForward.normalize();

  // 取得攝影機右方，讓 A／D 真的代表畫面左／右。
  const cameraRight = new THREE.Vector3()
    .crossVectors(cameraForward, new THREE.Vector3(0, 1, 0))
    .normalize();

  // 結合前後與左右輸入，得到世界座標的移動方向。
  let moveX =
    cameraForward.x * forwardInput +
    cameraRight.x * rightInput;
  let moveZ =
    cameraForward.z * forwardInput +
    cameraRight.z * rightInput;

  // 對角線移動也要保持相同速度。
  const length = Math.hypot(moveX, moveZ);
  moveX /= length;
  moveZ /= length;

  // 角色轉向移動方向，讓臉與前進方向一致。
  character.rotation.y = Math.atan2(moveX, moveZ);

  // 攝影機先設定目標角度，實際角度會在下一幀慢慢轉過去。
  cameraYawTarget = normalizeAngle(
    character.rotation.y + Math.PI + Math.PI / 4
  );

  // 每秒移動 12 個單位。
  const distance = 12 * delta;

  // 呼叫共用移動函式，讓鍵盤與滑鼠使用相同碰撞規則。
  tryMoveCharacter(moveX, moveZ, distance);

  return true;
}

// 把滑鼠位置射到草地上，取得角色要走向的地面座標。
function updateMouseTarget(event) {
  // 依畫布實際大小，把滑鼠位置轉成 NDC座標。
  const rect = renderer.domElement.getBoundingClientRect();
  mouseNdc.x =
    ((event.clientX - rect.left) / rect.width) * 2 - 1;
  mouseNdc.y =
    -((event.clientY - rect.top) / rect.height) * 2 + 1;

  // 從攝影機射出一條射線，並只檢查草地。
  mouseRaycaster.setFromCamera(mouseNdc, camera);
  const intersections = mouseRaycaster.intersectObject(grass, false);

  // 射線有碰到草地時，記錄目標位置並開始移動。
  if (intersections.length > 0) {
    mouseTarget.copy(intersections[0].point);
    mouseTargetActive = true;
  } else {
    mouseTargetActive = false;
  }
}

// 讓角色持續走向滑鼠目前指到的草地位置。
function moveCharacterTowardMouseTarget(delta) {
  // 沒有有效目標時，不移動角色。
  if (!mouseTargetActive) {
    return false;
  }

  // 計算角色與滑鼠目標之間的水平距離。
  const deltaX = mouseTarget.x - character.position.x;
  const deltaZ = mouseTarget.z - character.position.z;
  const distanceToTarget = Math.hypot(deltaX, deltaZ);

  // 已經靠近目標時停止，避免角色在目標點附近抖動。
  if (distanceToTarget < 0.45) {
    mouseTargetActive = false;
    return false;
  }

  // 正規化移動方向，並以每秒 8 個單位走向目標。
  const moveX = deltaX / distanceToTarget;
  const moveZ = deltaZ / distanceToTarget;
  tryMoveCharacter(moveX, moveZ, 8 * delta);

  // 角色轉向目標，攝影機保持在後方 45 度。
  character.rotation.y = Math.atan2(moveX, moveZ);
  cameraYawTarget = normalizeAngle(
    character.rotation.y + Math.PI + Math.PI / 4
  );
  cameraDistanceTarget = 18;

  return true;
}

// 讓主角的手腳擺動，並加上走路時的上下彈跳。
function animateCharacter(delta, isMoving) {
  // 走路時累加動畫時間。
  if (isMoving) {
    walkTime += delta * 10;
  }

  // 取得左右手腳的擺動角度。
  const swing = isMoving ? Math.sin(walkTime) * 0.65 : 0;
  const lerpAmount = Math.min(1, delta * 12);

  // 左右腿與左右手臂向相反方向擺動。
  leftLeg.rotation.x = THREE.MathUtils.lerp(
    leftLeg.rotation.x,
    swing,
    lerpAmount
  );
  rightLeg.rotation.x = THREE.MathUtils.lerp(
    rightLeg.rotation.x,
    -swing,
    lerpAmount
  );
  leftArm.rotation.x = THREE.MathUtils.lerp(
    leftArm.rotation.x,
    -swing,
    lerpAmount
  );
  rightArm.rotation.x = THREE.MathUtils.lerp(
    rightArm.rotation.x,
    swing,
    lerpAmount
  );

  // 走路時讓主角上下彈跳。
  character.position.y = isMoving
    ? Math.abs(Math.sin(walkTime)) * 0.08
    : 0;
}

// 記錄相機是否已跟隨主角，以及實際角度與目標角度。
let hasMoved = false;
let cameraYaw = 5 * Math.PI / 4;
let cameraYawTarget = 5 * Math.PI / 4;
let cameraPitch = Math.PI / 4;
let cameraPitchTarget = Math.PI / 4;
let cameraDistance = 48;
let cameraDistanceTarget = 48;

// 把角度轉成 0 到 2π 之間，方便攝影機持續跟隨。
function normalizeAngle(angle) {
  return (angle + Math.PI * 2) % (Math.PI * 2);
}

// 計算兩個角度間最短的轉動差，避免從 359 度突然跳到 1 度。
function shortestAngleDifference(from, to) {
  let difference = (to - from + Math.PI) % (Math.PI * 2) - Math.PI;
  if (difference < -Math.PI) {
    difference += Math.PI * 2;
  }
  return difference;
}

// 相機目前看向的目標位置。
const cameraTarget = new THREE.Vector3(0, 0, 0);
const desiredCameraTarget = new THREE.Vector3(0, 0, 0);

// 更新相機：初始看整個街區，開始走後跟著主角。
function updateCamera(delta, isMoving) {
  // 鍵盤移動時，第一次切換為跟隨模式。
  if (isMoving && !hasMoved) {
    hasMoved = true;
    cameraDistanceTarget = 18;
  }

  // 未移動時看街區中心，移動後看主角胸口。
  if (hasMoved) {
    desiredCameraTarget.set(
      character.position.x,
      character.position.y + 1.2,
      character.position.z
    );
  } else {
    desiredCameraTarget.set(0, 0, 0);
  }

  // 平滑移動相機看向的目標，避免畫面突然跳動。
  cameraTarget.lerp(
    desiredCameraTarget,
    1 - Math.exp(-delta * 4)
  );

  // 用最短角度差慢慢轉向目標，避免攝影機突然翻轉。
  cameraYaw +=
    shortestAngleDifference(cameraYaw, cameraYawTarget) *
    (1 - Math.exp(-delta * 3));

  //俯角也慢慢靠近目標，避免上下畫面突然抖動。
  cameraPitch = THREE.MathUtils.lerp(
    cameraPitch,
    cameraPitchTarget,
    1 - Math.exp(-delta * 4)
  );

  // 拉近或拉遠也使用平滑追蹤，減少縮放造成的暈眩。
  cameraDistance = THREE.MathUtils.lerp(
    cameraDistance,
    cameraDistanceTarget,
    1 - Math.exp(-delta * 5)
  );

  // 用球面座標計算相機位置，讓滑鼠旋轉與縮放都能使用。
  const desiredPosition = new THREE.Vector3(
    cameraTarget.x +
      cameraDistance * Math.sin(cameraPitch) * Math.sin(cameraYaw),
    cameraTarget.y + cameraDistance * Math.cos(cameraPitch),
    cameraTarget.z +
      cameraDistance * Math.sin(cameraPitch) * Math.cos(cameraYaw)
  );

  // 平滑移動相機，並始終看向目前目標。
  camera.position.lerp(
    desiredPosition,
    1 - Math.exp(-delta * 8)
  );
  camera.lookAt(cameraTarget);
}

// 記錄滑鼠拖曳模式與上一個位置。
let pointerMode = null;
let lastPointerX = 0;
let lastPointerY = 0;

// 按下滑鼠時，左鍵設定角色目標，右鍵拖曳旋轉攝影機。
renderer.domElement.addEventListener("pointerdown", (event) => {
  // 左鍵按下地面位置後，角色會持續走向該位置。
  if (event.button === 0) {
    updateMouseTarget(event);
    event.preventDefault();
    return;
  }

  // 只有右鍵會進入攝影機旋轉模式。
  if (event.button !== 2) {
    return;
  }

  pointerMode = "orbit";
  lastPointerX = event.clientX;
  lastPointerY = event.clientY;
  renderer.domElement.setPointerCapture(event.pointerId);
  event.preventDefault();
});

// 右鍵拖曳時更新攝影機角度，移動時不會讓角色亂走。
renderer.domElement.addEventListener("pointermove", (event) => {
  // 沒有按住右鍵時，不做任何角色或攝影機動作。
  if (!pointerMode) {
    return;
  }

  const deltaX = event.clientX - lastPointerX;
  const deltaY = event.clientY - lastPointerY;
  lastPointerX = event.clientX;
  lastPointerY = event.clientY;

  // 右鍵拖曳：左右轉動攝影機，俯角限制在舒適範圍。
  cameraYawTarget = normalizeAngle(
    cameraYawTarget - deltaX * 0.008
  );
  cameraPitchTarget = THREE.MathUtils.clamp(
    cameraPitchTarget + deltaY * 0.006,
    Math.PI / 5,
    Math.PI / 3
  );

  event.preventDefault();
});

// 放開滑鼠或取消拖曳時，結束目前模式。
function endPointerDrag(event) {
  pointerMode = null;

  if (
    event &&
    renderer.domElement.hasPointerCapture(event.pointerId)
  ) {
    renderer.domElement.releasePointerCapture(event.pointerId);
  }
}
renderer.domElement.addEventListener("pointerup", endPointerDrag);
renderer.domElement.addEventListener("pointercancel", endPointerDrag);

// 禁止右鍵選單，讓右鍵拖曳能直接旋轉攝影機。
renderer.domElement.addEventListener("contextmenu", (event) => {
  event.preventDefault();
});

// 滾輪可以拉近或拉遠攝影機。
renderer.domElement.addEventListener("wheel", (event) => {
  cameraDistanceTarget = THREE.MathUtils.clamp(
    cameraDistanceTarget + event.deltaY * 0.03,
    12,
    80
  );
  event.preventDefault();
}, { passive: false });

// 視窗大小改變時，更新相機比例與繪圖器大小。
function handleResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener("resize", handleResize);

// 記錄上一幀時間，讓移動速度不受電腦效能影響。
let lastTime = 0;

// 持續更新主角、相機與畫面。
renderer.setAnimationLoop((time) => {
  // 換算每幀經過的秒數，並限制最大值避免跳太大。
  const delta = Math.min((time - lastTime) / 1000, 0.05);
  lastTime = time;

  // 更新主角移動與手腳動畫。
  const keyboardMoving = moveCharacter(delta);
  const mouseTargetMoving =
    !keyboardMoving &&
    moveCharacterTowardMouseTarget(delta);
  const isMoving = keyboardMoving || mouseTargetMoving;
  animateCharacter(delta, isMoving);

  // 更新相機位置。
  updateCamera(delta, isMoving);

  // 繪製目前場景。
  renderer.render(scene, camera);
});
```
:::
::::

![貼圖_4]()

---


## 作業檢核清單

> 完成 1 / 14 項（打包時間：2026/12/14 11:52:31）

- [ ] 學習1：搭出一塊小鎮街區：已詢問 AI 並記錄結果（還沒有紀錄）
- [x] 學習2：主角在街上走：已詢問 AI 並記錄結果（1 次，1 次成功）
- [ ] 學習3：走進電玩店：已詢問 AI 並記錄結果（還沒有紀錄）
- [ ] 學習4：電動玩具測驗機：已詢問 AI 並記錄結果（還沒有紀錄）
- [ ] 學習5：手機也能玩：已詢問 AI 並記錄結果（還沒有紀錄）
- [ ] 驗收條件全部通過（10 / 17）
- [ ] 筆記有網頁截圖（0 張）
- [ ] 反思三題都寫了（1 / 3）
- [ ] three.js 用 lib/three.module.js，沒有用 CDN　*自行勾選*
- [ ] main.js、arcade.js 每一段都有中文註解　*自行勾選*
- [ ] 主角不會穿牆，可以進出電玩店　*自行勾選*
- [ ] 測驗機從 questions.csv 隨機出 5 題，有分數、愛心、倒數和 8-bit 音效　*自行勾選*
- [ ] 手機模式可以走路、進門、作答　*自行勾選*
- [ ] GitHub Pages 網址打得開，而且和電腦上看到的一樣　*自行勾選*
