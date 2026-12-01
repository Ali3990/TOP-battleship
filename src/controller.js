
let player;
let enemy;
let gameOverStatus = false;

export function gameOverCheck(board) {
    if (gameOverStatus) return; // game has not ended

    if (board.allSunk()) {
        return gameOverStatus = true;
    }
}


export function newGame() {
    playerName(); //does this need to be async?

    // Clears the h3 element with id="player-name", then replaces it with the users' chosen name
    // create human and computer players
    // human player places all ships first, then computer player places ships at random
    // render the boards
    // connect enemy board clicks to playerTurn
}


export function playerName(input) {
    const name = document.getElementById("player-name");
    name.innerHTML = "";
    name.innerHTML = input;
    
}

export function playerTurn(row, col) {

}


export function compTurn() {

}