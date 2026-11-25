import { Player, ComputerPlayer } from "../player.js";
import { Gameboard } from "../gameboard.js";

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
    let comp;
    beforeEach(() => {
        comp = new ComputerPlayer();
    })

    test("Computer runs 2 attack phases. Number of cell optons reduced from 100 -> 98.", () => {
        comp.pickAttack();
        comp.pickAttack();
        expect(comp.allCells.length).toBe(98);
    })

    test("both row and col land between 0 and 9", () => {
        const [row, col] = comp.pickAttack();

        expect(row).toBeGreaterThanOrEqual(0);
        expect(row).toBeLessThanOrEqual(9);
        expect(col).toBeGreaterThanOrEqual(0);
        expect(col).toBeLessThanOrEqual(9);
    })

    test("100 picks are all different", () => {
        // Set automatically removes any duplicates
        const set = new Set();

        for (let i = 0; i < 100; i++) {
            const [row, col] = comp.pickAttack();
            set.add(`${row},${col}`);
        }

        expect(set.size).toBe(100);
    })
})