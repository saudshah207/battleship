import { maxGameboardCoordinate } from "../Gameboard/Gameboard.js";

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

function getRandomGameboardCoordinate() {
  return Math.floor(Math.random() * (maxGameboardCoordinate + 1));
}
