export class Player {
  #gameboard;

  #name;

  constructor(gameboard, name) {
    this.#gameboard = gameboard;
    this.#name = name;
  }

  get gameboard() {
    return this.#gameboard;
  }

  get name() {
    return this.#name;
  }
}
