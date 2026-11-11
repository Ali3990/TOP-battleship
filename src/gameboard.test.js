import { Gameboard } from "./gameboard.js";
import { Ship } from "./ship.js";

describe("Test gameboard functionality:", () => {
    const gb = new Gameboard; //creates board full of nulls
    const ship = new Ship(3);
    gb.placeShip(ship, 1, 0, "horizontal");


    test("hitting empty space records a 'miss' attack.", () => {
        expect(gb.receiveAttack(0,0)).toBe("miss");
    })

    test("hitting the 3-length ship at the base", () => {
        expect(gb.receiveAttack(1,0)).toBe("hit")
    })

    test("hitting the 3-length ship at middle", () => {
        expect(gb.receiveAttack(1,1)).toBe("hit")
    })

    test("hitting the 3-length ship at end", () => {
        expect(gb.receiveAttack(1,2)).toBe("hit")
    })

    test("Missing the 3-length ship in adjacent cell", () => {
        expect(gb.receiveAttack(1,3)).toBe("miss")
    })

})






// test("Place 1-length ship and attack it", () => {
    
// })