import "./style.css";
import { newGame, playRound } from "./controller.js";
import { addBoardClickListener } from "./DOM.js";

// initiate board setup.
newGame();
addBoardClickListener(playRound);

// Round(s) start after the player clicks on the first spot on enemy board.





