import { Ship } from "./ship.js";

describe("A ship size of 3", () => {
    let ship;

    beforeEach(() => {
        ship = new Ship(3);
        ship.hit(); //first hit
    })

    test("The ship has not sunk", () => {
        expect(ship.isSunk()).toBe(false);
    })

    test("The ship has been hit", () =>{
        expect(ship.length).toBe(2)
    })
})




