import "./style.css";
import { Ship} from "./ship.js";
import { ComputerPlayer, Player } from "./player.js";
import { renderBoard, renderLabelAxis } from "./DOM.js";
import { enterPlayerName, gameOverCheck, newGame, playerTurn, compTurn, playRound } from "./controller.js";


//create players and render the boards
const player = new Player();
const enemy = new ComputerPlayer();

newGame();

renderBoard(player.board, "player-board", true);
renderBoard(enemy.board, "computer-board", false);
renderLabelAxis();

const enemyShip = new Ship(5);
enemy.board.placeShip(enemyShip, 0, 0, "horizontal");

const shipOne = new Ship(4);
player.board.placeShip(shipOne, 1, 2, "horizontal");

const shipTwo = new Ship(6);
player.board.placeShip(shipTwo, 3, 1, "horizontal");

const shipThree = new Ship(3);
player.board.placeShip(shipThree, 4, 8, "vertical");

const shipFour = new Ship(5);
player.board.placeShip(shipFour, 5, 3, "vertical");

renderBoard(player.board, "player-board", true);
renderBoard(enemy.board, "computer-board", false);


const compBoard = document.querySelector('#computer-board');
compBoard.addEventListener("click", (event) => {
    const cellClick = event.target;
    const row = Number(cellClick.dataset.row);
    const col = Number(cellClick.dataset.col);

    if (Number.isNaN(row)) return;
        // clicks between gaps produce 'undefined'
       
    playRound(player, enemy, row, col);
})
