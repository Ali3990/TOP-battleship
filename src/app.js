import "./style.css";
import { Ship} from "./ship.js";
import { ComputerPlayer, Player } from "./player.js";
import { renderBoard, renderLabelAxis } from "./DOM.js";
import { enterPlayerName } from "./controller.js";

//create players and render the boards
const player = new Player();
const enemy = new ComputerPlayer();

renderBoard(player.board, "player-board", true);
renderBoard(enemy.board, "computer-board", false);
renderLabelAxis();

enterPlayerName();
