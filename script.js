const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const restartBtn = document.getElementById('restart');

let currentPlayer = "X";
let running = true;
let board = ["", "", "", "", "", "", "", "", ""];

const winConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

cells.forEach((cell, index) => {
    cell.addEventListener('click', () => cellClicked(cell, index));
});

restartBtn.addEventListener('click', restartGame);

function cellClicked(cell, index) {
    if (board[index] !== "" || !running) return;

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;

    checkWinner();
}

function checkWinner() {
    let won = false;

    for (let condition of winConditions) {
        const [a, b, c] = condition;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            won = true;
            break;
        }
    }

    if (won) {
        statusText.textContent = `Player ${currentPlayer} wins! 🎉`;
        running = false;
    } else if (!board.includes("")) {
        statusText.textContent = "It's a Draw!";
        running = false;
    } else {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        statusText.textContent = `Player ${currentPlayer}'s turn`;
    }
}

function restartGame() {
    currentPlayer = "X";
    running = true;
    board = ["", "", "", "", "", "", "", "", ""];
    statusText.textContent = "Player X's turn";
    cells.forEach(cell => cell.textContent = "");
}