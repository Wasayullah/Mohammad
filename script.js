let currentPlayer = 'X';
let board = ['', '', '', '', '', '', '', '', ''];
const winCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6] // diagonals
];

// function handleClick(index) {
//   if (!board[index]) {
//     board[index] = currentPlayer;
//     render();
//     if (checkWin()) {
//       document.getElementById('message').innerText = `${currentPlayer} wins!`;
//     } else if (board.every(cell => cell !== '')) {
//       document.getElementById('message').innerText = 'It\'s a draw!';
//     } else {
//       currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
//     }
//   }
// }

function checkWin() {
  return winCombinations.some(combination => {
    return combination.every(index => board[index] === currentPlayer);
  });
}

function render() {
  const boxes = document.querySelectorAll('.box');
  boxes.forEach((box, index) => {
    box.innerText = board[index];
    if (board[index] === 'X') {
      box.style.color = 'Red';
    } else if (board[index] === 'O') {
      box.style.color = 'Yellow';
    }
  });
}

function resetGame() {
  currentPlayer = 'X';
  board = ['', '', '', '', '', '', '', '', ''];
  document.getElementById('message').innerText = '';
  render();
}
function displayWinnerDialog(winner) {
  const dialog = document.createElement('div');
  dialog.classList.add('winner-dialog');
  dialog.innerText = `${winner} wins!`;
  document.body.appendChild(dialog);
  setTimeout(() => {
    dialog.remove();
  }, 2000);
}

function handleClick(index) {
  if (!board[index]) {
    board[index] = currentPlayer;
    render();
    if (checkWin()) {
      displayWinnerDialog(currentPlayer);
    } else if (board.every(cell => cell !== '')) {
      document.getElementById('message').innerText = 'It\'s a draw!';
    } else {
      currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    }
  }
}
