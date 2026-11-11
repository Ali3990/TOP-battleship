
export class Gameboard {
    constructor() {
        this.grid = Array.from({length: 10}, () => Array(10).fill(null));
        this.missedAttacks = new Set();
    }

    receiveAttack(row, col) {
        let target = this.grid[row][col];
        if (target !== null) {
            target.hit();               // increments timesHit
            if (target.isSunk()) {
                return "You sank a ship!"
            } 
            return "hit";
        } else {
            this.missedAttacks.add(`${row},${col}`); //keep track of attacks that missed
            return "miss";
        }
    }

    placeShip(ship, row, col, orientation) {

        if (orientation === "horizontal") {
            for (let i=0; i < ship.length; i++) {
                this.grid[row][col + i] = ship;
            }
        } else if (orientation === "vertical") {
            for (let i=0; i < ship.length; i++) {
                this.grid[row + i][col] = ship;
            }
        }
    }





}
