import { Gameboard } from "./gameboard.js";
import { Ship } from "./ship.js";

describe("Test gameboard functionality:", () => {
    const gb = new Gameboard; //creates board full of nulls
    const ship = new Ship(3);
    const longShip = new Ship(6);

    test("Placing 3-length ship", () => {
        expect(gb.placeShip(ship, 1, 0, "horizontal")).toBe("Ship has been placed.");
    })

    test("hitting empty space records a 'miss' attack.", () => {
        expect(gb.receiveAttack(0,0)).toBe("miss");
    })

    test("hitting the 3-length ship the first time", () => {
        expect(gb.receiveAttack(1,0)).toBe("hit");
        expect(ship.timesHit).toBe(1);
    })

    test("hitting the 3-length ship a second time", () => {
        expect(gb.receiveAttack(1,1)).toBe("hit");
        expect(ship.timesHit).toBe(2);
    })

    test("Sink the ship at 3 hits", () => {
        expect(gb.receiveAttack(1,2)).toBe("You sank a ship!")
        expect(ship.timesHit).toBe(3);
    })

    test("Missing the 3-length ship in adjacent cell", () => {
        expect(gb.receiveAttack(1,3)).toBe("miss")
    })

    test("Check missedAttacks on the board", () => {
        expect(gb.missedAttacks.has("0,0")).toBe(true)
        expect(gb.missedAttacks.has("1,3")).toBe(true)
        expect(gb.missedAttacks.has("9,9")).toBe(false)
        expect(gb.missedAttacks.size).toBe(2);
    })

    test("Ship out of bounds on right edge", () =>  {
        expect(gb.placeShip(longShip, 8, 8, "horizontal")).toBe("Ship placement is out of bounds.")
    })

    test("Ship out of bounds on bottom edge", () =>  {
        expect(gb.placeShip(longShip, 8, 0, "vertical")).toBe("Ship placement is out of bounds.")
    })

    test("Long ship wasn't placed, only the length 3 ship exists", () => {
        expect(gb.placedShips.length).toBe(1);
    })
})






// test("Place 1-length ship and attack it", () => {
    
// })