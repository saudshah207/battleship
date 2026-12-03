import "./main.css";
import {
  selectors,
  generateCells,
  populateWithShips,
  update,
} from "./ui/gameboard.js";
import { Player } from "./app/Player/Player.js";
import { Gameboard } from "./app/Gameboard/Gameboard.js";
import { attackAsComputer } from "./app/Player/computerAttack.js";
import "./ui/eventHandler.js";

const gameboards = document.querySelectorAll(selectors.gameboard);

for (const board of gameboards) {
  generateCells(board);
}

const humanPlayer = new Player(new Gameboard(), "Saud"),
  computerPlayer = new Player(new Gameboard(), "Computer");

computerPlayer.attack = attackAsComputer;

populateWithShips(humanPlayer.gameboard);
populateWithShips(computerPlayer.gameboard);

update(humanPlayer.gameboard, gameboards[0]);
update(computerPlayer.gameboard, gameboards[1]);

export { humanPlayer, computerPlayer };
