export class Ship {
  #length;
  #hits = 0;

  constructor(length) {
    this.#length = length;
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
