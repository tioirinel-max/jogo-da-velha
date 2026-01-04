const boardElement = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');

let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;
const PLAYER_X = "X"; // Você
const COMPUTER_O = "O"; // Computador

const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Linhas
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Colunas
    [0, 4, 8], [2, 4, 6]             // Diagonais
];

function handleCellClick(e) {
    const index = e.target.getAttribute('data-index');

    if (board[index] !== "" || !gameActive) return;

    makeMove(index, PLAYER_X);

    if (gameActive) {
        statusText.innerText = "Computador pensando...";
        setTimeout(computerMove, 500); // Pequeno atraso para parecer real
    }
}

function makeMove(index, player) {
    board[index] = player;
    cells[index].innerText = player;
    cells[index].classList.add(player.toLowerCase());
    checkResult();
}

function computerMove() {
    if (!gameActive) return;

    // Estratégia simples: pegar o primeiro espaço vazio
    let availableMoves = board.map((val, idx) => val === "" ? idx : null).filter(val => val !== null);
    
    if (availableMoves.length > 0) {
        const randomIndex = availableMoves[Math.floor(Math.random() * availableMoves.length)];
        makeMove(randomIndex, COMPUTER_O);
        if (gameActive) statusText.innerText = "Sua vez (X)";
    }
}

function checkResult() {
    let roundWon = false;

    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        statusText.innerText = board.includes(PLAYER_X) && !board.includes(COMPUTER_O) ? "Você venceu!" : "O Computador venceu!";
        const winner = board.find(p => p !== ""); // Simplificação para status
        statusText.innerText = `Fim de jogo!`;
        gameActive = false;
        return;
    }

    if (!board.includes("")) {
        statusText.innerText = "Empate!";
        gameActive = false;
    }
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    statusText.innerText = "Sua vez (X)";
    cells.forEach(cell => {
        cell.innerText = "";
        cell.classList.remove('x', 'o');
    });
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetBtn.addEventListener('click', resetGame);