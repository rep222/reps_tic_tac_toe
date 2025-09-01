function Gameboard() {
    const board = [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""],
    ];
    const getBoard = () => board;
    const markCell = (row, col, playerMark) => (board[row][col] = playerMark);
    const printBoard = () => console.log(board);

    return {
        getBoard,
        markCell,
        printBoard,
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
    let activePlayer = players[0];
    const switchPlayerTurn = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
    };
    const getActivePlayer = () => activePlayer;
    const printNewRound = () => {
        board.printBoard();
        console.log(`${getActivePlayer().name}'s turn`);
    };
    const playRound = (row, col) => {
        const mark = getActivePlayer().mark;
        board.markCell(row, col, mark);
        console.log(`Marked ${row} row, ${col} column with ${mark}`);
        switchPlayerTurn();
    };
    return {
        playRound,
        getActivePlayer,
        getBoard: board.getBoard,
    };
}
GameController();
