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