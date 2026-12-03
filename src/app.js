import "./style.css";
import { Ship} from "./ship.js";
import { ComputerPlayer, Player } from "./player.js";
import { renderBoard, renderLabelAxis } from "./DOM.js";
import { enterPlayerName, gameOverCheck, newGame, playerTurn, compTurn } from "./controller.js";

//create players and render the boards
const player = new Player();
const enemy = new ComputerPlayer();

newGame();

renderBoard(player.board, "player-board", true);
renderBoard(enemy.board, "computer-board", false);
renderLabelAxis();

// const enemyShip = new Ship(5);
// enemy.board.placeShip(enemyShip, 0, 0, "horizontal");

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

for (let i=0; i < 100; i++) {
    compTurn(player, enemy);
}


