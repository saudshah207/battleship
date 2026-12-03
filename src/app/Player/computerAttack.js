import { getRandomCoordinate as getRandomGameboardCoordinate } from "../Gameboard/Gameboard.js";

export function attackAsComputer(opponentGameboard) {
  let hitOrMiss;

  let row, column;

  do {
    row = getRandomGameboardCoordinate();
    column = getRandomGameboardCoordinate();

    hitOrMiss = opponentGameboard.recieveAttack(row, column);

    console.log("Trying to hit or miss");
  } while (hitOrMiss === undefined);

  return [hitOrMiss, [row, column]];
}
