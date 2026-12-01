import "./main.css";
import { selectors, generateCells } from "./ui/gameboard.js";

const gameboards = document.querySelectorAll(selectors.gameboard);

for (const board of gameboards) {
  generateCells(board);
}
