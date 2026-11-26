import { Ship } from "./Ship.js";

export class Gameboard {
  #minCoordinate = 0;
  #maxCoordinate = 10;

  #ships = {};

  // ships shouldn't overlap
  placeShip(row, column, length, orientation) {
    if (!this.isValidCoordinate(row) || !this.isValidCoordinate(column))
      return null;

    const ship = new Ship(length, orientation);

    occupiedCoordinates = [];

    coordinate = [row, column];
    occupiedCoordinates.push(coordinate);

    if (this.#isShipAtCoordinate(coordinate)) return null;

    for (let count = 0; count < length - 1; count++) {
      if (orientation === "horizontal") column++;
      else row++;

      coordinate = [row, column];
      occupiedCoordinates.push(coordinate);

      if (this.#isShipAtCoordinate(coordinate)) return null;
    }

    for (const coordinate of occupiedCoordinates) {
      this.#ships[coordinate] = ship;
    }

    return occupiedCoordinates;
  }

  isValidCoordinate(coordinate) {
    return (
      coordinate >= this.#minCoordinate && coordinate <= this.#maxCoordinate
    );
  }

  #isShipAtCoordinate(coordinate) {
    return Boolean(this.#ships[coordinate]);
  }
}
