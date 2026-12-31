/* Common: places the guess pin on a fixed red-green-blue range spectrum */
window.ClosenessMeter = class ClosenessMeter {
  constructor(pinElement, statusElement, start, end) {
    this.pin = pinElement;
    this.status = statusElement;
    this.start = start;
    this.end = end;
    this.previousDistance = null;
  }
  update(guess, secret) {
    const span = this.end - this.start;
    const position = span === 0 ? 50 : ((guess - this.start) / span) * 100;
    this.pin.style.left = `${Math.max(0, Math.min(100, position))}%`;
    const distance = Math.abs(secret - guess);
    if (this.previousDistance === null) this.status.textContent = "FIRST GUESS";
    else if (distance < this.previousDistance) this.status.textContent = "CLOSER ↑";
    else if (distance > this.previousDistance) this.status.textContent = "FARTHER ↓";
    else this.status.textContent = "SAME DISTANCE";
    this.previousDistance = distance;
  }
  reset() {
    this.previousDistance = null;
    this.pin.style.left = "0%";
    this.status.textContent = "READY";
  }
};
