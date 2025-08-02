const cells = document.querySelectorAll(".cell");
const message = document.getElementById("message");
const btnRestart = document.getElementById("restart");
const modeRadios = document.getElementsByName("mode");

const xImg = "<img src='./images/x.png' />";
const oImg = "<img src='./images/o.png' />";

let boardState = ["", "", "", "", "", "", "", "", ""];
let player = "x";
let running = false;
let mode = "single"; // default

const winPatterns = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

// ✨ New: Animation helper
function showAnimatedMessage(text) {
  message.classList.remove("type-zoom");   // Reset animation
  void message.offsetWidth;                // Reflow trick
  message.textContent = text;              // Set new message
  message.classList.add("type-zoom");      // Add animation class
}

function init() {
  cells.forEach(cell => cell.addEventListener("click", boxClick));
  btnRestart.addEventListener("click", restartGame);
  modeRadios.forEach(radio => {
    radio.addEventListener("change", () => {
      mode = document.querySelector('input[name="mode"]:checked').value;
      restartGame();
    });
  });

  showAnimatedMessage(`${player.toUpperCase()} Your Turn`);
  running = true;
}

function boxClick() {
  const index = this.dataset.index;

  if (boardState[index] !== "" || !running) return;

  makeMove(index, player);

  if (mode === "single" && running && player === "o") {
    setTimeout(computerMove, 500);
  }
}

function makeMove(index, currentPlayer) {
  boardState[index] = currentPlayer;
  cells[index].innerHTML = currentPlayer === "x" ? xImg : oImg;
  checkWinner();
}

function computerMove() {
  const emptyIndices = boardState
    .map((val, i) => val === "" ? i : null)
    .filter(i => i !== null);

  if (emptyIndices.length === 0) return;

  const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  makeMove(randomIndex, "o");
}

function changePlayer() {
  player = player === "x" ? "o" : "x";
  showAnimatedMessage(`${player.toUpperCase()} Your Turn`);
}

function checkWinner() {
  for (let pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (
      boardState[a] !== "" &&
      boardState[a] === boardState[b] &&
      boardState[a] === boardState[c]
    ) {
      showAnimatedMessage(`${player.toUpperCase()} Wins! 🎉`);
      running = false;
      return;
    }
  }

  if (!boardState.includes("")) {
    showAnimatedMessage("Draw! 🤝");
    running = false;
  } else {
    changePlayer();
  }
}

function restartGame() {
  boardState = ["", "", "", "", "", "", "", "", ""];
  cells.forEach(cell => (cell.innerHTML = ""));
  player = "x";
  running = true;
  showAnimatedMessage(`${player.toUpperCase()} Your Turn`);
}

init();