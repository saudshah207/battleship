import { Ship } from "../Ship/Ship.js";

export class Gameboard {
  static #minCoordinate = 0;
  static #maxCoordinate = 9;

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
    if (!Gameboard.#isShipPlacementValid(row, column, length, orientation))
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

  static #isValidCoordinate(coordinate) {
    return (
      coordinate >= Gameboard.#minCoordinate &&
      coordinate <= Gameboard.#maxCoordinate
    );
  }

  static #isShipPlacementValid(row, column, length, orientation) {
    const areCoordinatesValid =
      Gameboard.#isValidCoordinate(row) && Gameboard.#isValidCoordinate(column);

    const isPlacementOnBoard =
      areCoordinatesValid && orientation === "vertical"
        ? row + length <= Gameboard.#maxCoordinate
        : column + length <= Gameboard.#maxCoordinate;

    return areCoordinatesValid && isPlacementOnBoard;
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

  static getRandomCoordinate() {
    return Math.floor(Math.random() * (Gameboard.#maxCoordinate + 1));
  }

  populateWithShipsRandomly() {
    const ships = Ship.getStandardShipSet();

    for (const ship of ships) {
      for (let count = 0; count < ship.quantity; count++) {
        let isShipPlaced = false;

        do {
          isShipPlaced = this.placeShip(
            Gameboard.getRandomCoordinate(),
            Gameboard.getRandomCoordinate(),
            ship.length,
            ship.orientation,
          );
        } while (!isShipPlaced);
      }
    }
  }
}

export const getRandomCoordinate = Gameboard.getRandomCoordinate;
