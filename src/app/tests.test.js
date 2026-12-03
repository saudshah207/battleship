import { describe, expect, test } from "@jest/globals";
import { Ship } from "./Ship/Ship.js";
import { Gameboard } from "./Gameboard/Gameboard.js";
import { Player } from "./Player/Player.js";
import { attackAsComputer } from "./Player/computerAttack.js";

const ship = new Ship(3);

describe("Ship's hit method works as expected", () => {
  test("Increments hit count correctly", () => {
    ship.hit();

    expect(ship.hits).toBe(1);

    ship.hit();
    ship.hit();

    expect(ship.hits).toBe(3);
  });

  test("Doesn't increment hit count when ship has already sunk", () => {
    ship.hit();

    expect(ship.hits).toBe(3);
  });
});

const gameboard = new Gameboard();

describe("Gameboard's placeShip method works as expected", () => {
  test("Places ship correctly", () => {
    expect(gameboard.placeShip(2, 0, 3, "vertical")).toEqual([
      [2, 0],
      [3, 0],
      [4, 0],
    ]);
  });

  test("Doesn't place ship at invalid coordinates", () => {
    expect(gameboard.placeShip(-1, 0, 3, "vertical")).toBe(null);
  });

  test("Doesn't place ship if it overlaps with existing ships", () => {
    expect(gameboard.placeShip(3, 0, 2, "horizontal")).toBe(null);
  });

  test("Doesn't place ship if it goes off board", () => {
    expect(gameboard.placeShip(9, 0, 4, "vertical")).toBe(null);
    expect(gameboard.placeShip(0, 9, 2, "horizontal")).toBe(null);
  });
});

describe("Gameboard's recieveAttack method works as expected", () => {
  test("Reports hit or miss correctly", () => {
    expect(gameboard.recieveAttack(2, 0)).toBe(true);
    expect(gameboard.recieveAttack(4, 0)).toBe(true);

    expect(gameboard.recieveAttack(7, 4)).toBe(false);
  });

  test("Doesn't recieve attack at already hit or miss coordinates", () => {
    expect(gameboard.recieveAttack(2, 0)).toBe(undefined);
    expect(gameboard.recieveAttack(4, 0)).toBe(undefined);

    expect(gameboard.recieveAttack(7, 4)).toBe(undefined);
  });
});

describe("Gameboard can report whether all ships have been sunk", () => {
  gameboard.placeShip(3, 4, 2, "horizontal");

  test("Reports sunk state correctly", () => {
    gameboard.recieveAttack(3, 0);

    expect(gameboard.allShipsSunk).toBe(false);

    gameboard.recieveAttack(3, 4);
    gameboard.recieveAttack(3, 5);

    expect(gameboard.allShipsSunk).toBe(true);
  });
});

describe("Players have their own gameboard", () => {
  const playerOne = new Player(new Gameboard(), "Saud"),
    playerTwo = new Player(new Gameboard(), "Computer");

  playerTwo.attack = attackAsComputer;

  playerOne.gameboard.placeShip(9, 0, 4, "horizontal");
  playerOne.gameboard.placeShip(0, 9, 4, "vertical");
  playerOne.gameboard.placeShip(9, 0, 4, "horizontal");

  playerTwo.gameboard.placeShip(9, 0, 4, "horizontal");
  playerTwo.gameboard.placeShip(5, 4, 2, "vertical");
  playerTwo.gameboard.placeShip(6, 2, 1, "vertical");

  test("Players can place their ships independently of each other", () => {
    expect(Object.keys(playerOne.gameboard.ships)).toEqual([
      "9,0",
      "9,1",
      "9,2",
      "9,3",

      "0,9",
      "1,9",
      "2,9",
      "3,9",
    ]);

    expect(Object.keys(playerTwo.gameboard.ships)).toEqual([
      "9,0",
      "9,1",
      "9,2",
      "9,3",

      "5,4",
      "6,4",

      "6,2",
    ]);
  });

  test("Players can attack each other's gameboards", () => {
    expect(playerOne.attack(5, 3, playerTwo.gameboard)).toBe(false);
    expect(playerOne.attack(5, 4, playerTwo.gameboard)).toBe(true);
    expect(playerOne.attack(5, 4, playerTwo.gameboard)).toBe(undefined);

    expect(playerTwo.attack(playerOne.gameboard)[0]).not.toBe(undefined);
  });
});
