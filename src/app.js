import "./style.css";
import { newGame, playRound, dropShip, rotateShips } from "./controller.js";
import { renderLabelAxis, addBoardClickListener, addBoardDropListener, addRotateListener, addGameStartListener, renderBoard } from "./DOM.js";
import { ComputerPlayer, Player } from "./player.js";

// render the boards for temporary display
const playerPlaceholder = new Player();
const enemyPlaceholder = new ComputerPlayer();
renderBoard(playerPlaceholder.board, "player-board", false);
renderBoard(enemyPlaceholder.board, "computer-board", false);


// Round(s) start after the player clicks on the first spot on enemy board.
addGameStartListener(newGame);

// listener on enemy board to trigger attacks
addBoardClickListener(playRound);

// listener on human player board to place ships via drag and drop.
addBoardDropListener(dropShip);

// rotate ship placement button
addRotateListener(rotateShips);

renderLabelAxis();





