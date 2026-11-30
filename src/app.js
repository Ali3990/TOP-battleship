import "./style.css";
import { Ship} from "./ship.js";
import { ComputerPlayer, Player } from "./player.js";
import { renderBoard, renderLabelAxis } from "./DOM.js";

// 1. create players and render the boards
const player = new Player();
const enemy = new ComputerPlayer();

renderBoard(player.board, "player-board", true);
renderBoard(enemy.board, "computer-board", false);
renderLabelAxis();


// 2. place ships on each board
const playerShip = new Ship(4)
player.board.placeShip(playerShip, 3, 3, "horizontal");

const enemyShip = new Ship(3)
enemy.board.placeShip(enemyShip, 0, 1, "vertical");

renderBoard(player.board, "player-board", true);
renderBoard(enemy.board, "computer-board", false);

// 3. test attacks
player.board.receiveAttack(3,3); // hit
player.board.receiveAttack(1,2); // miss
enemy.board.receiveAttack(0, 0); // miss
enemy.board.receiveAttack(1, 1); // hit

renderBoard(player.board, "player-board", true);
renderBoard(enemy.board, "computer-board", true);