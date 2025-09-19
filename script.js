// elements
const gameBoard = document.getElementById("game-board");
const toastPanel = document.getElementById('toast');
const newRoundBtn = document.getElementById('new-round-btn')
const resetGameBtn = document.getElementById('reset-game-btn');
const player1ScoreEl = document.getElementById("player-1-score")
const player2ScoreEl = document.getElementById("player-2-score")

// effect
const popSound = new Audio('./sound/pop.mp3')

// scores
let player1ScoreCount = 0;
let player2ScoreCount = 0;

let gameStatus = {
    state: "inProgress", // "inProgress" | "Draw" | "win"
    currentTurn: 'x',
    winner: null
}

let winningCombo = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7,],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]

player1ScoreEl.textContent = player1ScoreCount
player2ScoreEl.textContent = player2ScoreCount

const createGameBoard = () => {
    for (i = 0; i < 9; i++) {
        const box = document.createElement('div')
        box.classList.add('box')
        box.id = i
        gameBoard.appendChild(box)
    }
}

gameBoard.addEventListener("click", (e) => {
    if (!e.target.classList.contains('box') || e.target.textContent) {
        e.preventDefault()
        return
    }

    if (gameStatus.state !== 'inProgress') {
        return
    };

    // sound effects
    popSound.currentTime = 0
    popSound.play()

    e.target.textContent = gameStatus.currentTurn;
    e.target.classList.add(gameStatus.currentTurn);


    // check for win or draw
    let winner = checkWinner();
    console.log(winner)

    if (winner) {
        gameStatus.winner = winner;
        gameStatus.state = "win"

        if (winner === 'x') {
            player1ScoreCount += 1
            player1ScoreEl.textContent = player1ScoreCount

        } else if (winner === 'o') {
            player2ScoreCount += 1
            player2ScoreEl.textContent = player2ScoreCount
        }

        toastPanel.classList.add('show')

        return
    }

    if (checkDraw()) {
        gameStatus.state = 'draw'
        gameStatus.winner = null

        toastPanel.classList.add('show')

        return
    }

    gameStatus.currentTurn = gameStatus.currentTurn === "x" ? "o" : "x"
})

const initGame = () => {
    gameStatus.state = "inProgress";
    gameStatus.winner = null;
    gameStatus.currentTurn = 'x';

    createGameBoard()
}
initGame()


const checkWinner = () => {
    const boxes = gameBoard.children;

    for (let combos of winningCombo) {
        const [a, b, c] = combos


        if (boxes[a].textContent && boxes[a].textContent === boxes[b].textContent && boxes[a].textContent === boxes[c].textContent) {
            return boxes[a].textContent
        }
    }

    // return null
    console.log('checking')
}

const checkDraw = () => {
    const boxes = gameBoard.children;
    return Array.from(boxes).every(box => box.textContent !== '')
}

newRoundBtn.addEventListener('click', () => {
    gameBoard.innerHTML = ''
    toastPanel.classList.remove('show')
    initGame()
})

resetGameBtn.addEventListener('click', () => {
    gameBoard.innerHTML = ''
    toastPanel.classList.remove('show')
    player1ScoreCount = 0
    player2ScoreCount = 0
    player1ScoreEl.textContent = player1ScoreCount
    player2ScoreEl.textContent = player2ScoreCount
    initGame()
})