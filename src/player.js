import { Gameboard } from "./gameboard.js";

export class Player {
    constructor() {
        this.board = new Gameboard();
    }
}


export class ComputerPlayer extends Player {
    constructor() {
        super(); //copy's Player class properties first.
        this.allCells = Array.from({ length: 10 }, (_, row) =>
            Array.from({ length: 10 }, (_, col) => [row, col])).flat();
    }

    pickAttack() {
        const cellIndex = Math.floor(Math.random() * (this.allCells.length));
        // removes the targeted cell as an array and returns it as [row, col].
        const targetCell = this.allCells.splice(cellIndex, 1)[0];
        return targetCell; 
    }
}