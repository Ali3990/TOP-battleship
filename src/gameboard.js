export class Gameboard {
    constructor() {
        this.grid = Array.from({length: 10}, () => Array(10).fill(null));
    }

    receiveAttack(row, col) {
        let target = this.grid[row][col];
        if (target !== null) {
            return target = "hit";
        } else {
            return target = "miss";
        }
    }

    placeShip(ship, row, col, orientation) {

        if (orientation === "horizontal") {
            for (let i=0; i < ship.length - 1; i++) {
                this.grid[row][col + i] = ship;
            }
        } else if (orientation === "vertical") {
            for (let i=0; i < ship.length - 1; i++) {
                this.grid[row + i][col] = ship;
            }
        }
    }





}
