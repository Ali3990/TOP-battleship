import { ComputerPlayer, Player } from "./player.js";
import { renderBoard, renderLabelAxis } from "./DOM.js";
import { Ship } from "./ship.js";

let nextTurn = "player";
let gameOverStatus = false;
let inputName;
let player;
let enemy;

export function gameOverCheck(player, enemy) {
    // when either checks to be true, the game has ended and winner is declared.

    if (player.board.allSunk()) {
        gameOverStatus = true;
        return "You have been defeated...";
    }
        
    if (enemy.board.allSunk()) {
        gameOverStatus = true;
        const playerHeader = document.getElementById("player-name");
        const inputName = playerHeader.textContent;
        return `${inputName} is the winner!`;}
}


// This runs first at start.
export function newGame() {
    enterPlayerName();
    nextTurn = "player";
    gameOverStatus = false;

    player = new Player();
    enemy = new ComputerPlayer();

    const shipLengths = [5, 4, 3, 3, 2];
    const successMsg = "Ship has been placed.";
    shipLengths.forEach((len) => {
        const ship = new Ship(len);
        let msg; 
        do {
            const rndRow = Math.floor(Math.random() * 10); // random row (0 to 9)
            const rndCol = Math.floor(Math.random() * 10); // random col (0 to 9)
            const rndOrientation = Math.random() < 0.5 ? "horizontal" : "vertical";
            msg = enemy.board.placeShip(ship, rndRow, rndCol, rndOrientation); 
        } while (msg !== successMsg);
    })

    renderBoard(player.board, "player-board", true);
    renderBoard(enemy.board, "computer-board", false);
    renderLabelAxis();


    // placeholder: human player places all ships first, then computer player places ships at random

    // render the boards
    // connect enemy board clicks to playerTurn
}


export function enterPlayerName() {
    const name = document.getElementById("player-name");
    inputName = prompt("Enter name:", "Player") || "Player";
    name.textContent = inputName;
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
        result.textContent = `${inputName}: ${attack}`;
        return;
    }

    if (attack === "Hit!" || attack === "Missed") {
        renderBoard(enemy.board, "computer-board", false);
        nextTurn = "enemy";
        result.textContent = `${inputName}: ${attack}`;
        return;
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
        result.textContent += `  |  Enemy: ${attack}`;
        return;
    }

    if (attack === "Hit!" || attack === "Missed") {
        renderBoard(player.board, "player-board", true);
        nextTurn = "player";
        result.textContent += `  |  Enemy: ${attack}`;
        return;
    }
}

// A single round consists of the player picking first, and the
// enemy picks right after.Al
export function playRound(row, col) {
    if (nextTurn !== "player") return;

    playerTurn(player, enemy, row, col);

    if (nextTurn === "enemy") {
        setTimeout(() => compTurn(player, enemy), 1500);
    }
}