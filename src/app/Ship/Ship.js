export class Ship {
  #length;
  #orientation;
  #hits = 0;

  constructor(length, orientation) {
    this.#length = length;
    this.#orientation = orientation;
  }

  get length() {
    return this.#length;
  }

  get orientation() {
    return this.#orientation;
  }

  get hits() {
    return this.#hits;
  }

  hit() {
    if (!this.isSunk()) this.#hits++;
  }

  isSunk() {
    return this.#hits === this.#length;
  }

  static getStandardShipSet() {
    const ships = [
      {
        length: 1,
        orientation: null,
        quantity: 3,
      },
      {
        length: 2,
        orientation: "horizontal",
        quantity: 1,
      },
      {
        length: 2,
        orientation: "vertical",
        quantity: 1,
      },
      {
        length: 3,
        orientation: "vertical",
        quantity: 1,
      },
      {
        length: 4,
        orientation: "horizontal",
        quantity: 1,
      },
    ];

    return ships;
  }
}
