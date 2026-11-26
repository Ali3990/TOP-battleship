// This DOM module controls the rendering of the boards after every attack.

export function renderBoard(board, container, reveal=false) {
    // clear board first
    const boardElem = document.getElementById(`${container}`);
    boardElem.innerHTML = "";

    // render contents into each cell from this.grid
    board.grid.forEach((rowArray, r) => {
        rowArray.forEach((cellValue, c) => {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            
            // if human player, add "ship" to its class, used later in css.
            if (reveal) {cell.classList.add("ship");}

            // set the data-row and data-col attribute to the index values
            cell.dataset.row = r;
            cell.dataset.col = c;
            boardElem.append(cell);
        })
        
    })
}

