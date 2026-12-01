const selectors = {
  gameboard: "[data-ui='gameboard']",
};

const cssClasses = {
  gameboardCell: "gameboard-cell",
};

function generateCells(gameboard) {
  const rows = 10,
    columns = rows;

  let cell;

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      cell = document.createElement("div");

      cell.classList.add(cssClasses.gameboardCell);

      cell.dataset.row = row;
      cell.dataset.column = column;

      gameboard.append(cell);
    }
  }
}

export { selectors, generateCells };
