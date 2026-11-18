import { Gameboard } from "./gameboard.js";

export class Player {
    constructor() {
        this.board = new Gameboard();

    }
}


export class ComputerPlayer extends Player {
    constructor() {
        super();
    }
}