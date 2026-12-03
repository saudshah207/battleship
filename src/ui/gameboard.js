const selectors = {
  gameboardsWrapper: "[data-ui='gameboards']",
  gameboard: "[data-ui='gameboard']",
  computerGameboard: "[data-gameboard='computer']",
};

const cssClasses = {
  gameboardCell: "gameboard-cell",
  flex: "flex",
  flexCenter: "flex-center",
};

const gameboardsWrapper = document.querySelector(selectors.gameboardsWrapper);

function generateCells(gameboard) {
  const rows = 10,
    columns = rows;

  let cell;

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      cell = document.createElement("div");

      cell.classList.add(
        cssClasses.gameboardCell,
        cssClasses.flex,
        cssClasses.flexCenter,
      );

      cell.dataset.ui = "gameboard-cell";

      cell.dataset.row = row;
      cell.dataset.column = column;

      gameboard.append(cell);
    }
  }
}

function populateWithShips(gameboard) {
  gameboard.populateWithShipsRandomly();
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

function getMarker(attackResult) {
  const hitMarker = "X",
    missMarker = ".";

  return attackResult ? hitMarker : missMarker;
}

function attackCell(cell, human, computer) {
  const isComputerGameboard = cell.closest(selectors.computerGameboard);

  if (!isComputerGameboard) return;

  const humanAttackResult = human.attack(
    cell.dataset.row,
    cell.dataset.column,
    computer.gameboard,
  );

  if (humanAttackResult != undefined) {
    cell.textContent = getMarker(humanAttackResult);

    const [computerAttackResult, attackedHumanCoordinates] = computer.attack(
      human.gameboard,
    );

    const attackedHumanGameboardCell = gameboardsWrapper.querySelector(
      `[data-row='${attackedHumanCoordinates[0]}'][data-column='${attackedHumanCoordinates[1]}']`,
    );

    console.log(attackedHumanGameboardCell);

    if (attackedHumanGameboardCell)
      attackedHumanGameboardCell.textContent = getMarker(computerAttackResult);
  }
}

export { selectors, generateCells, populateWithShips, update, attackCell };
