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

describe("Gameboard's placeShip method works as expected", () => {
  const gameboard = new Gameboard();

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
