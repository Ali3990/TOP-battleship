import "./style.css";
import { Ship} from "./ship.js";
import { ComputerPlayer, Player } from "./player.js";
import { renderBoard, renderLabelAxis } from "./DOM.js";
import { enterPlayerName, gameOverCheck, newGame, playerTurn } from "./controller.js";

//create players and render the boards
const player = new Player();
const enemy = new ComputerPlayer();

newGame();

renderBoard(player.board, "player-board", true);
renderBoard(enemy.board, "computer-board", true);
renderLabelAxis();


const playerShip = new Ship(4)
player.board.placeShip(playerShip, 1, 2, "horizontal");

const enemyShip = new Ship (3)
enemy.board.placeShip(enemyShip, 3, 3, "vertical");

renderBoard(player.board, "player-board", true);
renderBoard(enemy.board, "computer-board", true);

playerTurn(player, enemy, 3, 3);
playerTurn(player, enemy, 4, 3);
playerTurn(player, enemy, 5, 3);
