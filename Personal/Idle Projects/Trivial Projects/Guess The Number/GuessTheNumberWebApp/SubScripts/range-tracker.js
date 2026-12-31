/* Common: narrows the possible interval after each incorrect guess */
window.RangeTracker = class RangeTracker {
  constructor(start, end) {
    this.start = start;
    this.end = end;
    this.low = start;
    this.high = end;
  }
  update(guess, secret) {
    if (guess < secret) this.low = Math.max(this.low, guess);
    else if (guess > secret) this.high = Math.min(this.high, guess);
    return this.getState();
  }
  getState() {
    return { low: this.low, high: this.high, width: this.high - this.low };
  }
  reset() { this.low = this.start; this.high = this.end; }
};
