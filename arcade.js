// arcade.js：電玩測驗機的題目讀取、答題與結算。
export function openArcade(onExit) {
  // 找到 index.html 中的 arcade 區塊。
  const box = document.getElementById("arcade");

  // 讓測驗機鋪滿畫面並置中顯示。
  box.style.display = "grid";
  box.style.placeItems = "center";
  box.style.background = "rgba(0,0,0,.82)";

  // 先顯示載入訊息。
  box.innerHTML =
    '<div id="arcade-card" style="max-width:720px;width:min(90vw,720px);padding:24px;color:#fff;background:#16091f;border:4px solid #ff2bd6;border-radius:16px;font-size:24px;text-align:center;">正在讀取題目...</div>';

  // 找到剛建立的測驗機卡片。
  const card = document.getElementById("arcade-card");

  // 用相對路徑讀取題目 CSV，並開始答題。
  loadQuestions(card, box, onExit).catch((error) => {
    card.textContent = `題目讀取失敗：${error.message}`;
  });
}

// 從 data/questions.csv 讀取題目，並建立答題流程。
async function loadQuestions(card, box, onExit) {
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
    .map((line) => line.split(","))
    .filter((row) => row.length >= 6);

  // 沒有題目時，顯示明確錯誤。
  if (questionRows.length === 0) {
    throw new Error("questions.csv 沒有題目");
  }

  // 隨機打亂題目，並最多取 5 題。
  const questions = questionRows
    .sort(() => Math.random() - 0.5)
    .slice(0, 5);

  // 記錄目前題號、分數與是否已作答。
  let questionIndex = 0;
  let score = 0;
  let answered = false;

  // 建立離開測驗機的函式，只有 Esc 或離開按鈕可以關閉。
  function closeArcade() {
    window.removeEventListener("keydown", handleKeydown);
    box.style.display = "none";
    if (onExit) {
      onExit();
    }
  }

  // 建立測驗機畫面，並加入標題與離開按鈕。
  card.replaceChildren();
  const title = document.createElement("h2");
  title.textContent = "GAME 電玩測驗機";
  title.style.margin = "0 0 16px";
  title.style.color = "#ff2bd6";
  card.append(title);

  const status = document.createElement("p");
  status.style.margin = "8px 0";
  card.append(status);

  const questionText = document.createElement("p");
  questionText.style.margin = "16px 0";
  card.append(questionText);

  const options = document.createElement("div");
  options.style.display = "grid";
  options.style.gap = "10px";
  card.append(options);

  const feedback = document.createElement("p");
  feedback.style.minHeight = "32px";
  feedback.style.margin = "12px 0";
  card.append(feedback);

  const exitButton = document.createElement("button");
  exitButton.textContent = "離開測驗機";
  exitButton.style.padding = "10px 18px";
  exitButton.style.cursor = "pointer";
  exitButton.addEventListener("click", closeArcade);
  card.append(exitButton);

  // 顯示目前題目與四個選項。
  function renderQuestion() {
    // 所有題目答完後，顯示分數與結束畫面。
    if (questionIndex >= questions.length) {
      status.textContent = `答題結束：${score} / ${questions.length}`;
      questionText.textContent =
        score === questions.length ? "YOU WIN！" : "GAME OVER！";
      options.replaceChildren();
      feedback.textContent = "按 Esc 或離開按鈕可以回到街區。";
      return;
    }

    // 取得目前題目的欄位。
    const row = questions[questionIndex];
    answered = false;
    status.textContent =
      `第 ${questionIndex + 1} 題 / 共 ${questions.length} 題　分數：${score}`;
    questionText.textContent = row[0];
    options.replaceChildren();
    feedback.textContent = "";

    // 建立 A、B、C、D 四個選項按鈕。
    const optionLabels = ["A", "B", "C", "D"];
    optionLabels.forEach((label, index) => {
      const button = document.createElement("button");
      button.textContent = `${label}：${row[index + 1]}`;
      button.style.padding = "12px";
      button.style.fontSize = "20px";
      button.style.cursor = "pointer";
      button.addEventListener("click", () => answer(label));
      options.append(button);
    });
  }

  // 比對答案，並進入下一題。
  function answer(selectedAnswer) {
    // 已作答時不接受重複答案。
    if (answered || questionIndex >= questions.length) {
      return;
    }

    answered = true;
    const correctAnswer = questions[questionIndex][5].trim().toUpperCase();

    // 答對加分，並顯示提示。
    if (selectedAnswer === correctAnswer) {
      score += 1;
      feedback.textContent = "答對了！";
      feedback.style.color = "#4ade80";
    } else {
      feedback.textContent = `答錯了，正確答案是 ${correctAnswer}`;
      feedback.style.color = "#fb7185";
    }

    // 等一下再顯示下一題，讓玩家看見答題結果。
    window.setTimeout(() => {
      questionIndex += 1;
      renderQuestion();
    }, 700);
  }

  // 鍵盤按 A、B、C、D 作答；按 Esc 離開。
  function handleKeydown(event) {
    const key = event.key.toLowerCase();

    if (key === "escape") {
      closeArcade();
      return;
    }

    if (["a", "b", "c", "d"].includes(key)) {
      answer(key.toUpperCase());
      event.preventDefault();
    }
  }

  // 開始第一題，並監聽答題鍵盤。
  renderQuestion();
  window.addEventListener("keydown", handleKeydown);
}