import { Gameboard } from "../gameboard.js";
import { Ship } from "../ship.js";
import { Player } from "../player.js";

describe("Gameboard: place ships, attacking, placing out of bounds", () => {
    const gb = new Gameboard; //creates board full of nulls
    const ship = new Ship(3);
    const longShip = new Ship(6);

    test("Placing 3-length ship", () => {
        expect(gb.placeShip(ship, 1, 0, "horizontal")).toBe("Ship has been placed.");
    })

    test("hitting empty space records a 'miss' attack.", () => {
        expect(gb.receiveAttack(0,0)).toBe("Missed");
    })

    test("hitting the 3-length ship the first time", () => {
        expect(gb.receiveAttack(1,0)).toBe("Hit!");
        expect(ship.timesHit).toBe(1);
    })

    test("hitting the 3-length ship a second time", () => {
        expect(gb.receiveAttack(1,1)).toBe("Hit!");
        expect(ship.timesHit).toBe(2);
    })

    test("Sink the ship at 3 hits", () => {
        expect(gb.receiveAttack(1,2)).toBe("A ship was sunk!")
        expect(ship.timesHit).toBe(3);
    })

    test("Missing the 3-length ship in adjacent cell", () => {
        expect(gb.receiveAttack(1,3)).toBe("Missed")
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

    test("Spot was already selected previously", () => {
        gb.receiveAttack(6, 3)
        expect(gb.receiveAttack(6, 3)).toBe("This spot was previously missed.");
    })

    test("Long ship wasn't placed, only the length 3 ship exists", () => {
        expect(gb.placedShips.length).toBe(1);
    })

    test("Place the long Ship - 2 ships placed", () => {
        expect(gb.placeShip(longShip, 3, 4, "vertical")).toBe("Ship has been placed.");
        expect(gb.placedShips.length).toBe(2);
    })

    test("1 ship sunk, 1 afloat", ()=> {
        expect(gb.allSunk()).toBe(false);
    })

    test("Sink long ship to sink all the ships", () => {
        gb.receiveAttack(3, 4)
        gb.receiveAttack(4, 4)
        gb.receiveAttack(5, 4)
        gb.receiveAttack(6, 4)
        gb.receiveAttack(7, 4)
        expect(gb.receiveAttack(8, 4)).toBe("A ship was sunk!")
    })

    test("All ships sunken", ()=> {
        expect(gb.allSunk()).toBe(true);
    })
})


describe("Rejects overlapping ships.", () => {
    let game;
    let fourShip;
    let fiveShip;

    beforeEach(() => {
        game = new Gameboard; //creates board full of nulls
        fourShip = new Ship(4);
        fiveShip = new Ship(5);
        game.placeShip(fourShip, 3, 3, "horizontal")
        game.receiveAttack(3, 5)
    })

    test("Placing a ship over an occupied spot is prohibited", () => {
        expect(game.placeShip(fiveShip, 3, 5, "vertical")).toBe("A ship already occupies this space.")
    })

    test("Five ship never gets added, due to previous overlap", () => {
        expect(game.placedShips.length).toBe(1);
    })

    test("Attack fourShip, fiveship doesn't take damage because it was never placed", () => {
        expect(fourShip.timesHit).toBe(1);
    })

    test("Repeated hit doesn't go through", () => {
        expect(game.receiveAttack(3, 5)).toBe("This spot was previously attacked.");
    })

})


describe("Test methods for false positive win conditions", () => {
    let player;
    let playerShip;

    beforeEach(() => {
        player = new Player();
        playerShip = new Ship(3);
    })

    test("AllSunk() only works when there's atleast one ship", () => {
        player.board.placeShip(playerShip, 3, 5, "horizontal");
        player.board.receiveAttack(3, 5);
        player.board.receiveAttack(3, 6);
        player.board.receiveAttack(3, 7);

        expect(player.board.allSunk()).toBe(true);
    })

    test("[].every(..) should not return true if no ships were placed.", () => {
        expect(player.board.allSunk()).toBe(false);
    })

})

