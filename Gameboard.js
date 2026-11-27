import { Ship } from "./Ship.js";

export class Gameboard {
  #minCoordinate = 0;
  #maxCoordinate = 10;

  #ships = {};

  #missedShots = {};
  #hitShots = {};

  #allShipsSunk = false;

  get ships() {
    return this.#ships;
  }

  get allShipsSunk() {
    return this.#allShipsSunk;
  }

  // ships shouldn't overlap
  placeShip(row, column, length, orientation) {
    if (!this.#isValidCoordinate(row) || !this.#isValidCoordinate(column))
      return null;

    const ship = new Ship(length, orientation);

    const [isOverlapping, occupiedCoordinates] = this.#isShipOverlapping(
      row,
      column,
      ship,
    );

    if (isOverlapping) return null;

    for (const coordinates of occupiedCoordinates) {
      this.#ships[coordinates] = ship;
    }

    return occupiedCoordinates;
  }

  #isShipOverlapping(row, column, ship) {
    const occupiedCoordinates = [];

    let coordinates = [row, column];

    occupiedCoordinates.push(coordinates);

    if (this.#getShip(coordinates)) return [true, occupiedCoordinates];

    for (let count = 0; count < ship.length - 1; count++) {
      if (ship.orientation === "horizontal") column++;
      else row++;

      coordinates = [row, column];
      occupiedCoordinates.push(coordinates);

      if (this.#getShip(coordinates)) return [true, occupiedCoordinates];
    }

    return [false, occupiedCoordinates];
  }

  #isValidCoordinate(coordinate) {
    return (
      coordinate >= this.#minCoordinate && coordinate <= this.#maxCoordinate
    );
  }

  #getShip(coordinates) {
    return this.#ships[coordinates];
  }

  recieveAttack(row, column) {
    const coordinates = [row, column];

    const ship = this.#getShip(coordinates);

    const alreadyShot =
      this.#hitShots[coordinates] || this.#missedShots[coordinates];

    if (alreadyShot) return;

    if (ship) {
      ship.hit();
      this.#hitShots[coordinates] = true;

      this.#haveAllShipsSunk();

      return true;
    }

    this.#missedShots[coordinates] = true;

    return false;
  }

  #haveAllShipsSunk() {
    this.#allShipsSunk =
      Object.keys(this.#hitShots).length === Object.keys(this.#ships).length;
  }
}
