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
}
