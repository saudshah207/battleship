import { Ship } from "./Ship.js";
import { describe, expect, test } from "@jest/globals";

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
