/* Common: keeps track of submitted guesses */
window.AttemptCounter = class AttemptCounter {
  constructor() { this.reset(); }
  reset() { this.count = 0; }
  increment() { this.count += 1; return this.count; }
  getCount() { return this.count; }
};
