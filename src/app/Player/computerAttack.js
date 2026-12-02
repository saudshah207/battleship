import { getRandomCoordinate as getRandomGameboardCoordinate } from "../Gameboard/Gameboard.js";

export function attackAsComputer(opponentGameboard) {
  let hitOrMiss;

  do {
    hitOrMiss = opponentGameboard.recieveAttack(
      getRandomGameboardCoordinate(),
      getRandomGameboardCoordinate(),
    );
  } while (hitOrMiss === undefined);

  return hitOrMiss;
}
