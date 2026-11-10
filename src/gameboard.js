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
}

