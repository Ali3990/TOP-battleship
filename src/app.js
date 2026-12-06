import "./style.css";
import { newGame, playRound } from "./controller.js";
import { renderLabelAxis, addBoardClickListener } from "./DOM.js";

// Round(s) start after the player clicks on the first spot on enemy board.
newGame();
addBoardClickListener(playRound);
renderLabelAxis();




