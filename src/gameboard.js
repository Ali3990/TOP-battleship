
export class Gameboard {
    constructor() {
        this.grid = Array.from({length: 10}, () => Array(10).fill(null));
    }

    receiveAttack(row, col) {
        let target = this.grid[row][col];
        if (target !== null) {
            //some logic to increase timesHit on the ship
            target.hit();
            return target = "hit";
        } else {
            return target = "miss";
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
