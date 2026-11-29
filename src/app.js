import "./style.css";
import "./player.js";
import "./ship.js";
import "./DOM.js";
import { ComputerPlayer, Player } from "./player.js";
import { renderBoard, renderLabelAxis } from "./DOM.js";

const player = new Player();
const enemy = new ComputerPlayer();

renderBoard(player.board, "player-board", true);
renderBoard(enemy.board, "computer-board", false);

renderLabelAxis();
