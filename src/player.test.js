import { Player, ComputerPlayer } from "./player.js";
import { Gameboard } from "./gameboard.js";

describe("Testing player type classes", () => {
    let player;
    let comp;
    beforeEach(() => {
        player = new Player();
        comp = new ComputerPlayer();
    })

    test("player is a class of Player", () => {expect(player).toBeInstanceOf(Player)})
    test("comp is a class of Player", () => {expect(comp).toBeInstanceOf(Player)})
    
    test("A new Player has a board that is an instance of Gameboard", () => {
        expect(player.board).toBeInstanceOf(Gameboard);
    })

    test("A Computer Player has a board that is an instance of Gameboard", () => {
        expect(comp.board).toBeInstanceOf(Gameboard);
    })

    test("The computer player and human player do not share the same board", () => {
        expect(comp.board).not.toBe(player.board);
    })
})

describe("Testing computer methods and properties", () => {
    const comp = new ComputerPlayer();
    comp.pickAttack();
    comp.pickAttack();

    test("Computer runs 2 attack phases. Number of cell optons reduced from 100 -> 98.", () => {
        expect(comp.allCells.length).toBe(98);
    })

})