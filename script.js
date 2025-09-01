function Gameboard() {
    const board = [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""],
    ];
    const getBoard = () => board;

    const markCell = (row, col, playerMark) => {
        if (board[row][col] !== "") return false;
        board[row][col] = playerMark;
        return true;
    };

    const printBoard = () => {
        const markedBoard = board.map((row) => row.map((col) => col));
        console.log(markedBoard);
    };
    const resetBoard = () => {
        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
                board[row][col] = "";
            }
        }
    };
    return {
        getBoard,
        markCell,
        printBoard,
        resetBoard,
    };
}

function GameController() {
    const board = Gameboard();
    const players = [
        {
            name: "Player 1",
            mark: "x",
        },
        {
            name: "Player 2",
            mark: "o",
        },
    ];
    let message = "";
    let activePlayer = players[0];
    const switchPlayerTurn = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
    };
    const getMessage = () => message;
    const getActivePlayer = () => activePlayer;
    const printNewRound = () => {
        if (checkWin(getActivePlayer().mark)) {
            message = `${getActivePlayer().name} has won the game!`;
        } else console.log(`${getActivePlayer().name}'s turn`);
        board.printBoard();
    };
    const checkWin = (playerMark) => {
        const gameBoard = board.getBoard();
        for (let row = 0; row < 3; row++) {
            if (
                gameBoard[row][0] === playerMark &&
                gameBoard[row][1] === playerMark &&
                gameBoard[row][2] === playerMark
            ) {
                return true;
            }
        }
        for (let col = 0; col < 3; col++) {
            if (
                gameBoard[0][col] === playerMark &&
                gameBoard[1][col] === playerMark &&
                gameBoard[2][col] === playerMark
            ) {
                return true;
            }
        }
        if (
            gameBoard[0][0] === playerMark &&
            gameBoard[1][1] === playerMark &&
            gameBoard[2][2] === playerMark
        ) {
            return true;
        }
        if (
            gameBoard[0][2] === playerMark &&
            gameBoard[1][1] === playerMark &&
            gameBoard[2][0] === playerMark
        ) {
            return true;
        }
        return false;
    };
    const isFull = () => {
        const b = board.getBoard();
        return b.every((row) => row.every((col) => col !== ""));
    };
    const resetGame = () => {
        board.resetBoard();
    };
    const playRound = (row, col) => {
        message = "";
        const mark = getActivePlayer().mark;
        const gameBoard = board.getBoard();
        if (gameBoard[row][col]) {
            message = `That cell is taken, try a different one!`;
            return;
        }
        board.markCell(row, col, mark);
        console.log(`Marked ${row} row, ${col} column with ${mark}`);
        printNewRound();
        if (checkWin(mark)) {
            activePlayer = activePlayer[0];
            resetGame();
        } else if (isFull()) {
            resetGame();
            message = `It's a draw!`;
        }
        switchPlayerTurn();
    };
    return {
        playRound,
        getActivePlayer,
        getBoard: board.getBoard,
        getMessage,
    };
}
function ScreenController() {
    const game = GameController();
    const playerTurn = document.querySelector(".turn");
    const boardDiv = document.querySelector(".board");
    const messageDiv = document.querySelector(".message");
    const dialog = document.querySelector(".dialog");
    const X_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
  <path fill="currentColor" d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z"/>
</svg>`;
    const O_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
  <path fill="currentColor" d="M12 20a8 8 0 0 1-8-8a8 8 0 0 1 8-8a8 8 0 0 1 8 8a8 8 0 0 1-8 8m0-18A10 10 0 0 0 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2"/>
</svg>`;
    const showDialog = () => {
        if (game.getMessage() !== "") {
            dialog.showModal();
        }
    };
    const updateScreen = () => {
        boardDiv.textContent = "";
        messageDiv.textContent = game.getMessage();
        showDialog();
        const board = game.getBoard();
        console.log(board);
        const activePlayer = game.getActivePlayer();
        playerTurn.textContent = `${activePlayer.name}'s turn...`;
        board.forEach((row, rowindex) => {
            row.forEach((col, colindex) => {
                let markHtml = "";
                if (col === "x") markHtml = X_SVG;
                if (col === "o") markHtml = O_SVG;

                const cellButton = document.createElement("button");
                cellButton.classList.add("cell");
                cellButton.dataset.column = colindex;
                cellButton.dataset.row = rowindex;
                cellButton.innerHTML = markHtml;
                boardDiv.appendChild(cellButton);
            });
        });
    };

    function clickHandlerBoard(e) {
        const selectedCol = e.target.dataset.column;
        const selectedRow = e.target.dataset.row;
        if (!selectedCol || !selectedRow) {
            console.log(`No cell selected!`);
            return;
        }
        game.playRound(selectedRow, selectedCol);
        updateScreen();
    }
    boardDiv.addEventListener("click", clickHandlerBoard);

    updateScreen();
}

ScreenController();
