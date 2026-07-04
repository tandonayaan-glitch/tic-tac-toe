const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const scoreXEl = document.getElementById('scoreX');
const scoreOEl = document.getElementById('scoreO');
const scoreDEl = document.getElementById('scoreD');

let board = Array(9).fill(null);
let currentPlayer = 'X';
let gameActive = true;
let scores = { X: 0, O: 0, D: 0 };

const wins = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function createBoard() {
  boardEl.innerHTML = '';
  board.forEach((_, i) => {
    const cell = document.createElement('button');
    cell.classList.add('cell');
    cell.dataset.index = i;
    cell.addEventListener('click', () => handleMove(i));
    boardEl.appendChild(cell);
  });
}

function handleMove(index) {
  if (!gameActive || board[index]) return;
  board[index] = currentPlayer;
  const cell = boardEl.children[index];
  cell.textContent = currentPlayer;
  cell.classList.add('filled', currentPlayer.toLowerCase());

  const winInfo = checkWin();
  if (winInfo) {
    gameActive = false;
    winInfo.line.forEach(i => boardEl.children[i].classList.add('win'));
    statusEl.textContent = `Player ${currentPlayer} wins! 🎉`;
    scores[currentPlayer]++;
    updateScores();
    return;
  }

  if (board.every(c => c)) {
    gameActive = false;
    statusEl.textContent = "It's a draw! 🤝";
    scores.D++;
    updateScores();
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateStatus();
}

function checkWin() {
  for (const line of wins) {
    const [a,b,c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { line, player: board[a] };
    }
  }
  return null;
}

function updateStatus() {
  statusEl.textContent = `Player ${currentPlayer}'s turn`;
  statusEl.classList.toggle('turn-x', currentPlayer === 'X');
  statusEl.classList.toggle('turn-o', currentPlayer === 'O');
}

function updateScores() {
  scoreXEl.textContent = scores.X;
  scoreOEl.textContent = scores.O;
  scoreDEl.textContent = scores.D;
}

function newRound() {
  board = Array(9).fill(null);
  currentPlayer = 'X';
  gameActive = true;
  createBoard();
  updateStatus();
}

document.getElementById('resetBtn').addEventListener('click', newRound);
document.getElementById('resetScoreBtn').addEventListener('click', () => {
  scores = { X: 0, O: 0, D: 0 };
  updateScores();
  newRound();
});

createBoard();
updateStatus();