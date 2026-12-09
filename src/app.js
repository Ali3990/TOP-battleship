import "./style.css";
import { newGame, playRound, dropShip } from "./controller.js";
import { renderLabelAxis, addBoardClickListener, addBoardDropListener } from "./DOM.js";

// Round(s) start after the player clicks on the first spot on enemy board.
newGame();

// listener on enemy board to trigger attacks
addBoardClickListener(playRound);

// listener on human player board to place ships via drag and drop.
addBoardDropListener(dropShip);

renderLabelAxis();





