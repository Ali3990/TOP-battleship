import { Ship } from "../ship.js";

describe("A ship size of 3", () => {
    let ship;

    beforeEach(() => {
        ship = new Ship(3);
        ship.hit(); //first hit
        ship.hit();
        ship.hit();
    })

    test("The ship has sunk", () => { expect(ship.isSunk()).toBe(true); })

    test("The ship has been hit", () =>{ expect(ship.timesHit).toBe(3); })  
})

describe("A ship size of 4", () => {
    let ship;

    beforeEach(() => {
        ship = new Ship(4);
        ship.hit(); //first hit
        ship.hit();
        
    })

    test("The ship is still afloat", () => { expect(ship.isSunk()).toBe(false); })

    test("The ship has been hit", () =>{ expect(ship.timesHit).toBe(2); })  
})




