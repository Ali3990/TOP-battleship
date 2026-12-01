let gameOverStatus = false;

export function gameOverCheck(playerboard, enemyboard) {
    // when either checks to be true, the game has ended and winner is declared.

    if (playerboard.allSunk()) {
        gameOverStatus = true;
        return "You have been defeated...";
    }
        
    if (enemyboard.allSunk()) {
        gameOverStatus = true;
        const playerHeader = document.getElementById("player-name");
        const name = playerHeader.textContent;
        return `${name} is the winner!`;}
}


export function newGame() {
    enterPlayerName(); //does this need to be async?

    // Clears the h3 element with id="player-name", then replaces it with the users' chosen name
    // create human and computer players
    // human player places all ships first, then computer player places ships at random
    // render the boards
    // connect enemy board clicks to playerTurn
}


export function enterPlayerName() {
    const name = document.getElementById("player-name");
    name.innerHTML = "";
    const input = prompt("Enter name:", "Player");
    name.innerHTML = input;

}

export function playerTurn(row, col) {

}


export function compTurn() {

}