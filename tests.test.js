import { describe, expect, test } from "@jest/globals";
import { Ship } from "./Ship.js";
import { Gameboard } from "./Gameboard.js";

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
