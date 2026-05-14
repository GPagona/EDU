const shapes = [
  {
    fullName: "triangle (equilàter, acutangle)",
    boardName: "Triangle ...",
    viewBox: "0 0 100 100",
    markup: '<polygon points="50,15 15,75.62 85,75.62" fill="#ec4899" stroke="#0f172a" stroke-width="4" />'
  },
  {
    fullName: "triangle (isòsceles, acutangle)",
    boardName: "Triangle ...",
    viewBox: "0 0 100 100",
    markup: '<polygon points="50,10 22,90 78,90" fill="#14b8a6" stroke="#0f172a" stroke-width="4" />'
  },
  {
    fullName: "triangle (escalé, rectangle)",
    boardName: "Triangle ...",
    viewBox: "0 0 100 100",
    markup: '<polygon points="28,14 28,86 80,86" fill="#06b6d4" stroke="#0f172a" stroke-width="4" />'
  },
  {
    fullName: "triangle (escalé, obtusangle)",
    boardName: "Triangle ...",
    viewBox: "0 0 100 100",
    markup: '<polygon points="2,90 42,90 96,36" fill="#22c55e" stroke="#0f172a" stroke-width="4" />'
  },
  {
    fullName: "quadrilàter (paral·lelogram, quadrat)",
    boardName: "Quadrilàter ...",
    viewBox: "0 0 100 100",
    markup: '<rect x="20" y="20" width="60" height="60" fill="#ef4444" stroke="#0f172a" stroke-width="4" />'
  },
  {
    fullName: "quadrilàter (paral·lelogram, rectangle)",
    boardName: "Quadrilàter ...",
    viewBox: "0 0 100 100",
    markup: '<rect x="30" y="8" width="40" height="84" fill="#f59e0b" stroke="#0f172a" stroke-width="4" />'
  },
  {
    fullName: "quadrilàter (paral·lelogram, rombe)",
    boardName: "Quadrilàter ...",
    viewBox: "0 0 100 100",
    markup: '<polygon points="50,10 82,50 50,90 18,50" fill="#8b5cf6" stroke="#0f172a" stroke-width="4" />'
  },
  {
    fullName: "quadrilàter (paral·lelogram, romboide)",
    boardName: "Quadrilàter ...",
    viewBox: "0 0 100 100",
    markup: '<polygon points="34,12 66,28 66,92 34,76" fill="#f43f5e" stroke="#0f172a" stroke-width="4" />'
  },
  {
    fullName: "quadrilàter (trapezi)",
    boardName: "Quadrilàter ...",
    viewBox: "0 0 100 100",
    markup: '<polygon points="16,30 64,30 82,66 16,66" fill="#3b82f6" stroke="#0f172a" stroke-width="4" />'
  },
  {
    fullName: "circumferència",
    boardName: "Cercle",
    viewBox: "0 0 100 100",
    markup: '<circle cx="50" cy="50" r="32" fill="#6366f1" stroke="#0f172a" stroke-width="4" />'
  },
  {
    fullName: "quadrilàter (trapezi)",
    boardName: "Quadrilàter ...",
    viewBox: "0 0 100 100",
    markup: '<polygon points="18,70 82,70 68,30 32,30" fill="#10b981" stroke="#0f172a" stroke-width="4" />'
  },
  {
    fullName: "trapezoide",
    boardName: "Quadrilàter ...",
    viewBox: "0 0 100 100",
    markup: '<polygon points="24,20 28,84 78,92 86,26" fill="#eab308" stroke="#0f172a" stroke-width="4" />'
  }
];

const welcomeScreen = document.getElementById("welcome-screen");
const gameScreen = document.getElementById("game-screen");
const startBtn = document.getElementById("start-btn");
const resetBtn = document.getElementById("reset-btn");
const board = document.getElementById("board");
const targetCard = document.getElementById("target-card");

function applyShapeColors() {
  const boardHue = Math.floor(Math.random() * 360);
  const separation = 90 + Math.floor(Math.random() * 81);
  const cardHue = (boardHue + separation) % 360;
  const boardColor = `hsl(${boardHue} 70% 58%)`;
  const cardColor = `hsl(${cardHue} 70% 58%)`;

  document.documentElement.style.setProperty("--board-shape-fill", boardColor);
  document.documentElement.style.setProperty("--card-shape-fill", cardColor);
}

function shuffle(array) {
  const clone = [...array];
  for (let i = clone.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [clone[i], clone[j]] = [clone[j], clone[i]];
  }
  return clone;
}

function shapeMarkup(shape, variant) {
  const variantClass = variant === "card" ? "shape-card" : "shape-board";
  const nameClass = "shape-name shape-name-card";
  const visibleName = shape.fullName;
  const labelMarkup =
    variant === "card" ? `<span class="${nameClass}">${visibleName}</span>` : "";
  return `
    <div class="shape-wrap ${variantClass}" aria-label="${shape.fullName}">
      <div class="shape-figure">
        <svg viewBox="${shape.viewBox}" role="img" aria-label="${shape.fullName}">
          ${shape.markup}
        </svg>
      </div>
      ${labelMarkup}
    </div>
  `;
}

function renderBoard(gameShapes) {
  board.innerHTML = "";

  gameShapes.forEach((shape) => {
    const cell = document.createElement("button");
    cell.className = "cell";
    cell.type = "button";
    cell.setAttribute("aria-pressed", "false");
    cell.innerHTML = shapeMarkup(shape, "board");

    cell.addEventListener("click", () => {
      const isEliminated = cell.classList.toggle("eliminated");
      cell.setAttribute("aria-pressed", isEliminated ? "true" : "false");
    });

    board.appendChild(cell);
  });
}

function renderTargetCard(shape) {
  targetCard.innerHTML = shapeMarkup(shape, "card");
}

function startGame() {
  const gameShapes = shuffle(shapes);
  const randomShape = gameShapes[Math.floor(Math.random() * gameShapes.length)];
  applyShapeColors();
  renderBoard(gameShapes);
  renderTargetCard(randomShape);
}

startBtn.addEventListener("click", () => {
  welcomeScreen.classList.remove("screen-active");
  gameScreen.classList.add("screen-active");
  startGame();
});

resetBtn.addEventListener("click", () => {
  startGame();
});
