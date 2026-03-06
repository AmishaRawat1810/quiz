export default class Quiz {
  #questions;
  #id;

  constructor(quiz) {
    this.#questions = quiz;
    this.#id = 0;
  }

  next() {
    const id = this.#id;
    const next = this.#questions[id];
  }
}