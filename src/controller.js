import { ComputerPlayer, Player } from "./player.js";
import { renderBoard, renderDock, showBanner} from "./DOM.js";
import { Ship } from "./ship.js";

let nextTurn = "player";
let gameOverStatus = false;
let inputName;
let player;
let enemy;
let timerID;
let phase = "idle";
let shipOrientation = "vertical";
const shipLengths = [5, 4, 3, 3, 2];
let deployedShipIndex = new Set();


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
    clearTimeout(timerID);
    enterPlayerName();
    nextTurn = "player";
    gameOverStatus = false;
    phase = "placement";
    shipOrientation  = "vertical";
    deployedShipIndex.clear();

    playerResult.textContent = "Place your ships..."
    compResult.textContent = "Place your ships..."

    player = new Player();
    enemy = new ComputerPlayer();
    placeFleetRandom(enemy.board);

    renderBoard(player.board, "player-board", true);
    renderBoard(enemy.board, "computer-board", false);
    
    // human player drags ships to their board.
    renderDock(shipLengths, deployedShipIndex, shipOrientation);
  
}


export function enterPlayerName() {
    const name = document.getElementById("player-name");
    inputName = prompt("Enter name:", "Player") || "Player";
    name.textContent = inputName;
}

// control the status display of each attack event:
const playerResult = document.getElementById("player-result");
const compResult = document.getElementById("computer-result");

export function playerTurn(player, enemy, row, col) {
    if (gameOverStatus) return; // game is already over, nothing happens.
    const attack = enemy.board.receiveAttack(row, col);

    if (attack === "This spot was previously attacked." || attack === "This spot was previously missed.") {
        compResult.textContent = attack;
        return; 
    }

    if (attack === "A ship was sunk!") {
        const gameStatus= gameOverCheck(player, enemy)
        if(gameOverStatus) {
            renderBoard(enemy.board, "computer-board", false);
            compResult.textContent = gameStatus;
            return;
        }
        renderBoard(enemy.board, "computer-board", false);
        nextTurn = "enemy";
        compResult.textContent = `${inputName}: ${attack}`;
        return;
    }

    if (attack === "Hit!" || attack === "Missed") {
        renderBoard(enemy.board, "computer-board", false);
        nextTurn = "enemy";
        compResult.textContent = `${inputName}: ${attack}`;
        return;
    } 
}


export function compTurn(player, enemy) {
    if (gameOverStatus) return; // game is already over, nothing happens.
    if (phase === "idle") return;

    //comp picks the cell at random, unpacks and converts to a number format.
    const targetCell = enemy.pickAttack(); 
    const attack = player.board.receiveAttack(targetCell[0], targetCell[1]);

    // the comp never picks only unpicked cells from .allCells
    // so there is no need to check for repeat cells.

     if (attack === "A ship was sunk!") {
        const gameStatus= gameOverCheck(player, enemy)
        if(gameOverStatus) {
            renderBoard(player.board, "player-board", true);
            playerResult.textContent = gameStatus;
            return;
        }
        renderBoard(player.board, "player-board", true);
        nextTurn = "player";
        playerResult.textContent = `Enemy: ${attack}`;
        return;
    }

    if (attack === "Hit!" || attack === "Missed") {
        renderBoard(player.board, "player-board", true);
        nextTurn = "player";
        playerResult.textContent = `Enemy: ${attack}`;
        return;
    }
}


export function playRound(row, col) {
    if (nextTurn !== "player") return;
    if (phase !== "battle") return;

    playerTurn(player, enemy, row, col);

    if (nextTurn === "enemy") {
        timerID = setTimeout(() => compTurn(player, enemy), 1500);
    }
}


export function dropShip(index, row, col) {
    if (deployedShipIndex.has(index)) return;

    const ship = new Ship(shipLengths[index]);
    const msg = player.board.placeShip(ship, row, col, shipOrientation);
    
    // if successfully placed..
    if (msg === "Ship has been placed.") {
        deployedShipIndex.add(index);
        renderBoard(player.board, "player-board", true);
        renderDock(shipLengths, deployedShipIndex, shipOrientation);
    }

    if (deployedShipIndex.size === shipLengths.length) {
        phase = "battle";
        showBanner("Let's Battle!");
        playerResult.textContent = ""
        compResult.textContent = ""
    }
}

export function rotateShips() {
    shipOrientation = shipOrientation === "vertical" ? "horizontal" : "vertical";
    renderDock(shipLengths, deployedShipIndex, shipOrientation)
}


export function placeFleetRandom(board) {
    const successMsg = "Ship has been placed.";
    shipLengths.forEach((len) => {
        const ship = new Ship(len);
        let msg; 
        do {
            const rndRow = Math.floor(Math.random() * 10); // random row (0 to 9)
            const rndCol = Math.floor(Math.random() * 10); // random col (0 to 9)
            const rndOrientation = Math.random() < 0.5 ? "horizontal" : "vertical";
            msg = board.placeShip(ship, rndRow, rndCol, rndOrientation); 
        } while (msg !== successMsg);
    })
}