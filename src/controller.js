import { ComputerPlayer, Player } from "./player.js";
import { renderBoard } from "./DOM.js";

let nextTurn = "player";
let gameOverStatus = false;

export function gameOverCheck(player, enemy) {
    // when either checks to be true, the game has ended and winner is declared.

    if (player.board.allSunk()) {
        gameOverStatus = true;
        return "You have been defeated...";
    }
        
    if (enemy.board.allSunk()) {
        gameOverStatus = true;
        const playerHeader = document.getElementById("player-name");
        const name = playerHeader.textContent;
        return `${name} is the winner!`;}
}

// This runs first at start.
export function newGame() {
    enterPlayerName();
    nextTurn = "player";
    gameOverStatus = false;

    // placeholder: human player places all ships first, then computer player places ships at random
    // render the boards
    // connect enemy board clicks to playerTurn
}

export function enterPlayerName() {
    const name = document.getElementById("player-name");
    const input = prompt("Enter name:", "Player") || "Player";
    name.textContent = input;
}


// control the status display of each attack event:
const result = document.getElementById("result");

export function playerTurn(player, enemy, row, col) {
    if (gameOverStatus) return; // game is already over, nothing happens.
    const attack = enemy.board.receiveAttack(row, col);

    if (attack === "This spot was previously attacked." || attack === "This spot was previously missed.") {
        result.textContent = attack;
        return; 
    }

    if (attack === "A ship was sunk!") {
        const gameStatus= gameOverCheck(player, enemy)
        if(gameOverStatus) {
            renderBoard(enemy.board, "computer-board", false);
            result.textContent = gameStatus;
            return;
        }
        renderBoard(enemy.board, "computer-board", false);
        nextTurn = "enemy";
        result.textContent = attack;
    }

    if (attack === "hit" || attack === "miss") {
        renderBoard(enemy.board, "computer-board", false);
        nextTurn = "enemy";
        result.textContent = attack;  
    } 
}

export function compTurn(player, enemy) {
    if (gameOverStatus) return; // game is already over, nothing happens.

    //comp picks the cell at random, unpacks and converts to a number format.
    const targetCell = enemy.pickAttack(); 
    const attack = player.board.receiveAttack(targetCell[0], targetCell[1]);

    // the comp never picks only unpicked cells from .allCells
    // so there is no need to check for repeat cells.

     if (attack === "A ship was sunk!") {
        const gameStatus= gameOverCheck(player, enemy)
        if(gameOverStatus) {
            renderBoard(player.board, "player-board", true);
            result.textContent = gameStatus;
            return;
        }
        renderBoard(player.board, "player-board", true);
        nextTurn = "player";
        result.textContent = attack;
    }

    if (attack === "hit" || attack === "miss") {
        renderBoard(player.board, "player-board", true);
        nextTurn = "player";
        result.textContent = attack;
    }
}