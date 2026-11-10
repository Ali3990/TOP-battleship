import { Gameboard } from "./gameboard.js";
import { Ship } from "./ship.js";

describe("Test gameboard functionality:", () => {
    const gb = new Gameboard; //creates board full of nulls
    const ship = new Ship(3);

    test("hitting empty space records a 'miss' attack.", () => {
        expect(gb.receiveAttack(0,0)).toBe("miss");
    })
})





// test("Place 1-length ship and attack it", () => {
    
// })