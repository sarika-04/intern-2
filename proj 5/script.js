const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");

let currentPlayer = "♔";
let gameActive = true;
let board = ["", "", "", "", "", "", "", "", ""];

const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];

cells.forEach(cell => cell.addEventListener("click", cellClick));
resetBtn.addEventListener("click", resetGame);

function cellClick() {
    const index = this.getAttribute("data-index");

    if (board[index] !== "" || !gameActive) return;

    board[index] = currentPlayer;
    this.textContent = currentPlayer;
    this.classList.add(currentPlayer === "♔" ? "player1" : "player2");

    checkWinner();
}

function checkWinner() {
    for (let pattern of winPatterns) {
        const [a, b, c] = pattern;

        if (board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]) {

            statusText.textContent = `Player ${currentPlayer} Wins! ♟`;
            gameActive = false;
            return;
        }
    }

    if (!board.includes("")) {
        statusText.textContent = "It's a Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "♔" ? "♞" : "♔";
    statusText.textContent = `Player ${currentPlayer} Turn`;
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    currentPlayer = "♔";
    statusText.textContent = "Player ♔ Turn";

    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("player1", "player2");
    });
}
