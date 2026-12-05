
export class Gameboard {
    constructor() {
        this.grid = Array.from({length: 10}, () => Array(10).fill(null));
        this.missedAttacks = new Set();
        this.landedAttacks = new Set();
        this.placedShips = [];
    }

    receiveAttack(row, col) {
        let target = this.grid[row][col];
        // check if spot was previously chosen.
        if (this.landedAttacks.has(`${row},${col}`)) return "This spot was previously attacked."
        if (this.missedAttacks.has(`${row},${col}`)) return "This spot was previously missed."

        // the gameboard can only have null or a Ship object
        if (target !== null) {
            this.landedAttacks.add(`${row},${col}`);
            target.hit();              
            if (target.isSunk()) {
                return "A ship was sunk!"
            } 
            return "Hit!";
        } else {
            this.missedAttacks.add(`${row},${col}`); //keep track of attacks that missed.
            return "Missed";
        }
    }

    placeShip(ship, row, col, orientation) {
        // A check to see if the ship falls within the board range.
        const betweenRange = (num) => num >= 0 && num <= 9;

        // map all the coordinates the ship will fit in.
        const coords = [];

        let rowStep = 0;
        let colStep = 0;
        if (orientation === "horizontal") { colStep = 1;}
        if (orientation === "vertical") { rowStep = 1;}

        for (let i = 0; i < ship.length; i++) {
            const square = [row + i * rowStep, col + i * colStep];
            coords.push(square);
        }


        // if every cell the ship plans to occupy is within grid range, add ship.
        if (coords.every(([row, col]) => betweenRange(row) && betweenRange(col))) {
            if (coords.every(([row, col]) => this.grid[row][col] === null)){
                coords.forEach(([row, col]) => {this.grid[row][col] = ship;})
                this.placedShips.push(ship);
                return "Ship has been placed.";
            } else { return "A ship already occupies this space."; }
        } else { return "Ship placement is out of bounds."; }
    }

    allSunk() {
        const allSunken = this.placedShips.every(ship => ship.isSunk());
        const hasShips =  this.placedShips.length > 0;

        // guard against an empty [].every() returning true. Each side must have atleast one ship. 
        if (allSunken && hasShips) {
            return true;
        } else {
            return false;
        }
    }


}
