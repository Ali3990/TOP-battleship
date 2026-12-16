let draggedShip = null;

// This DOM module controls the rendering of the boards after every attack.
// The human player board will display (reveal=true) their ships on the board, while the 
// enemy's ships are hidden (reveal=false).

export function renderBoard(board, container, reveal=false) {
    const boardElem = document.getElementById(`${container}`);
    boardElem.innerHTML = "";       // clear board first


    // render the board.grid into "cells" that can be only 4 different states:
    // Water (null), ship, miss, or hit.
    board.grid.forEach((rowArray, r) => {
        rowArray.forEach((cellValue, c) => {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            
            // add classes to the element to keep track of 'ship' (if human player), 'hit' or 'miss'.
            if (reveal && cellValue !== null) {cell.classList.add("ship");}
            if (board.missedAttacks.has(`${r},${c}`)) { cell.classList.add("miss");}
            if (board.landedAttacks.has(`${r},${c}`)) { cell.classList.add("hit");}

            // set the element's data-row and data-col attribute to the index values.
            cell.dataset.row = r;
            cell.dataset.col = c;
            boardElem.append(cell);
        })
    }) 
}


export function renderLabelAxis() {
    // grabs both labels-top and labels-left, set into nodelist.
    const labels = document.querySelectorAll('[class*="labels"]');
    labels.forEach((labelStrip) => {
        for (let i=0; i<=9; i++) {
            const label = document.createElement("div");
            label.classList.add("axis-num");
            label.textContent = i;
            labelStrip.append(label);
        }
    })
}


export function addBoardClickListener(onCellClick) {
    const compBoard = document.querySelector('#computer-board');
    compBoard.addEventListener("click", (event) => {
    const cellClick = event.target;
    const row = Number(cellClick.dataset.row);
    const col = Number(cellClick.dataset.col);

    // clicks between gaps produce 'undefined'
    if (Number.isNaN(row)) return;
        
    onCellClick(row, col); //pass in playRound.
    })
}

export function addBoardDropListener(onCellDrop) {
    const playerBoard = document.querySelector('#player-board');
    playerBoard.addEventListener("dragover", (event) => {
        // this portion fires repeatedly, clear the class and re-add, otherwise it leaves a 
        // trail of squares with the 'highlight' class as you hover the ship over the board.
        clearHighlight();
        event.preventDefault();
        
        
        // highlight all the cells that the full ship length will occupy. Similar pattern of placeShip.
        const cellHover = event.target;
        const row = Number(cellHover.dataset.row);
        const col = Number(cellHover.dataset.col);
        if (Number.isNaN(row)) return;

        let rowStep = 0;
        let colStep = 0;
        if (draggedShip.shipOrientation === "horizontal") { colStep = 1;}
        if (draggedShip.shipOrientation === "vertical") { rowStep = 1;}

        for (let i = 0; i < draggedShip.shipLength; i++) {
            const r = row + i * rowStep;
            const c = col + i * colStep;
            const cell = playerBoard.querySelector(`[data-row="${r}"][data-col="${c}"]`);
            if (cell) { cell.classList.add("highlight"); }
        }
    })

    playerBoard.addEventListener("drop", (event) => {
        event.preventDefault();
        const cellDrop = event.target;
        const row = Number(cellDrop.dataset.row);
        const col = Number(cellDrop.dataset.col);
        const index = event.dataTransfer.getData("text/plain"); // from dockShip.dataset.index
        if (Number.isNaN(row)) return;
        onCellDrop(Number(index), row, col);
    })
}

export function addRotateListener(rotateShipFunc) {
    const rotateBtn = document.getElementById("rotateBtn");
    rotateBtn.addEventListener("click", () => {
        rotateShipFunc();
        
    })
}



export function renderDock(shipLengths, placedIndexes, orientation) {
    const playerDock = document.getElementById("player-dock");
    playerDock.innerHTML = "";

    shipLengths.forEach((length, index) => {
        const dockShip = document.createElement("div");
        
        dockShip.dataset.index = index; // from shipLengths array in controller.js
        dockShip.classList.add("draggable-ship");
        if (orientation === "horizontal") {dockShip.classList.add("horizontal");}

        // Check: see if ship has been placed already.
        if (placedIndexes.has(index)) {
            dockShip.classList.add("placed");
            dockShip.draggable = false;  
        } else { 
            dockShip.addEventListener("dragstart", (event) => {
                event.target.classList.add("dragging"); // to control color
                event.dataTransfer.setData("text/plain", dockShip.dataset.index); //supplies the shipLengths index
                draggedShip = {shipLength: length, shipOrientation: orientation};
                const squareDim = dockShip.querySelector(".docked");
                event.dataTransfer.setDragImage(dockShip, squareDim.offsetWidth / 2, squareDim.offsetHeight / 2);
            })
            dockShip.addEventListener("dragend", (event) => {
                event.target.classList.remove("dragging");
                draggedShip = null;
                clearHighlight();
            })
            dockShip.draggable = true;
        }

        for (let i = 0; i < length; i++) {
            const square = document.createElement("div");
            square.classList.add("docked");
            dockShip.append(square);
        }

        playerDock.append(dockShip);
    })
}

function clearHighlight() {
    document.querySelectorAll(".highlight").forEach((cell) => {
        cell.classList.remove("highlight");
    })
}

export function showBanner(text) {
    const banner = document.createElement("div");
    banner.classList.add("banner");
    banner.textContent = text;
    document.body.append(banner);
    banner.addEventListener("animationend", () => {
        banner.remove();
    })
}


export function addGameStartListener() {
    const startBtn = document.getElementById("startBtn");
    startBtn.addEventListener("click", () => {
        const dialogName = document.getElementById("dialogue-name");
        dialogName.showModal();
    })
}

export function addNameSubmitListener(onSubmit) {
    const form = document.getElementById("dialogue-form"); 
    form.addEventListener("submit", () => {
        const nameInput = document.getElementById("nameInput");
        onSubmit(nameInput.value);
    })
}
