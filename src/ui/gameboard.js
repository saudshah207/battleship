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

function populateWithShips(gameboard) {
  gameboard.populateWithShipsRandomly(gameboard);
}

function update(gameboard, gameboardElement) {
  const ships = gameboard.ships;

  let row, column;

  for (const coordinates of Object.keys(ships)) {
    [row, column] = coordinates.split(",");

    const cell = gameboardElement.querySelector(
      `[data-row="${row}"][data-column="${column}"]`,
    );

    if (cell) cell.textContent = "S";
  }
}

export { selectors, generateCells, populateWithShips, update };
