import { humanPlayer, computerPlayer } from "../index.js";
import { attackCell } from "./gameboard.js";

const selectors = {
  gameboardCell: "[data-ui='gameboard-cell']",
};

const eventHandler = {
  delegateClickEvent(event) {
    const target = event.target;

    const targetGameboardCell = target.closest(selectors.gameboardCell);

    if (targetGameboardCell) {
      attackCell(targetGameboardCell, humanPlayer, computerPlayer);
    }
  },
};

document.addEventListener("click", eventHandler.delegateClickEvent);

export { eventHandler };
