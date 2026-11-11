
export class Gameboard {
    constructor() {
        this.grid = Array.from({length: 10}, () => Array(10).fill(null));
        this.missedAttacks = new Set();
        this.placedShips = [];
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
        // A check to see if the ship falls within the board range.
        const betweenRange = (num) => num >= 0 && num <= 9;

        const coords = [];

        let rowStep = 0;
        let colStep = 0;
        if (orientation === "horizontal") { colStep = 1;}
        if (orientation === "vertical") { rowStep = 1;}

        for (let i = 0; i < ship.length; i++) {
            const square = [row + i * rowStep, col + i * colStep];
            coords.push(square);
        }

        if (coords.every(([row, col]) => betweenRange(row) && betweenRange(col))) {

            
        } else {return "Ship placement is out of bounds."}

        // coords.forEach(([row, col]) => this.grid[row][col] = ship);

        ////

        // if (orientation === "horizontal") {
        //     if (betweenRange(row, 0, 9) && betweenRange(col + shipLength, 0, 9)) {
        //         this.placedShips.push(ship) //store the ship object 
        //         for (let i=0; i < ship.length; i++) {
        //             this.grid[row][col + i] = ship;
        //         }
        //     } else {
        //         return "Check your inputs."
        //     }
        // }
           
        // if (orientation === "vertical") {
        //     if (betweenRange(row + shipLength, 0, 9) && betweenRange(col, 0, 9)) {
        //         this.placedShips.push(ship)
        //         for (let i=0; i < ship.length; i++) {
        //             this.grid[row + i][col] = ship;
        //         }
        //     } else {
        //         return "Check your inputs."
        //     }
        // }
  
    }

    allSunk() {
        // if every ship returns true, then declare a winner.
        return this.placedShips.every(ship => ship.isSunk()); 
    }



}
