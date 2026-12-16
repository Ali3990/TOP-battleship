# Battleship

This is a browser-based version of the classic Battleship game, played against a computer opponent. I build this as part of [The Odin Project](https://www.theodinproject.com/)'s Full Stack JavaScript curriculum, with a focus on test-driven development and separating game logic from the user interface.

**Live demo:** [ali3990.github.io/TOP-battleship](https://ali3990.github.io/TOP-battleship/)

## Features

- Drag-and-drop ship placement, with a live preview of the cells a ship will occupy
- Horizontal and vertical ship orientation
- Placement validation that rejects ships that overlap or extend past the board edge
- A computer opponent that never attacks the same cell twice
- Hit, miss, sunk, and win/loss feedback after every turn
- Player name entry through a modal dialog
- A dark, terminal-inspired visual theme

## What I Learned

### Test-Driven Development
I wrote the core game logic (`Ship`, `Gameboard`, and `Player`) test-first using **Jest**, building the objects and verifying behavior one at a time. The suite has about 38 unit tests covering ship placement, bounds and overlap checks, attack handling, repeat-attack rejection, and win detection. Small, isolated tests made edge cases easier to track down. For example, an empty board reported "all ships sunk" because `[].every()` returns `true`, a subtle bug that I traced back to the logic layer and fixed with a safety guard.

### Separation of Concerns
The project is split into three layers with clear responsibilities:
- **Logic** (`ship.js`, `gameboard.js`, `player.js`): purely just game rules, which makes them straightforward to unit test.
- **Controller** (`controller.js`): controls the game state and turn flow.
- **DOM** (`DOM.js`): renders state and reports user input back through callbacks, without containing any game rules.

### JavaScript Concepts
- ES6 classes and inheritance (`ComputerPlayer extends Player`)
- Passing objects by reference: each board cell holds a reference to the same `Ship` instance, so a hit on any cell updates that ship directly
- Using `Set` with string keys (`"row,col"`) for fast lookups of attacked cells
- Array methods such as `every`, `some`, and `includes`, plus destructuring in callbacks
- Closures and module-scoped state

### Working with the DOM
- Event delegation on the board containers was an important concept that I learned during my research as I had to write down when to render the DOM, the frequency, and other eventlisteners that I encountered for the first time.
- The HTML Drag and Drop API (`dragstart`, `dragover`, `drop`, `dragend`, `dataTransfer`, `setDragImage`)
- `data-*` attributes and attribute selectors to map DOM cells to grid coordinates
- The native `<dialog>` element with `showModal()`

### Tooling
- Webpack with separate development and production configurations
- Babel and Jest for testing ES modules
- Git with incremental commits, and deployment to GitHub Pages
- Next: branching to avoid downtime of the app as I fix bugs or create additional features.

## Time Spent

Approximately **six weeks** (November to mid-December 2026), across 32 active working days and more than 70 commits.

## Running Locally

```bash
git clone git@github.com:Ali3990/TOP-battleship.git
cd TOP-battleship
npm install
```

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with live reload |
| `npm run build` | Create a production build in `dist/` |
| `npm test` | Run the Jest test suite |

## Built With

JavaScript (ES6+), HTML5, CSS3, Webpack, Babel, Jest
