/* Common: scrollable digit wheels for entering a number */
window.CombinationLocker = class CombinationLocker {
  constructor(container, digitCount) {
    this.container = container;
    this.digitCount = digitCount;
    this.digits = Array(digitCount).fill(0);
    this.render();
  }

  render() {
    this.container.innerHTML = "";
    this.wheels = [];
    this.digits.forEach((digit, index) => {
      const wheel = document.createElement("div");
      wheel.className = "digit-wheel";
      wheel.setAttribute("role", "group");
      wheel.setAttribute("aria-label", `Digit ${index + 1}`);
      const up = document.createElement("button");
      up.type = "button"; up.textContent = "▲"; up.setAttribute("aria-label", "Increase digit");
      const value = document.createElement("div");
      value.className = "digit-value"; value.textContent = digit;
      value.setAttribute("aria-live", "polite");
      const down = document.createElement("button");
      down.type = "button"; down.textContent = "▼"; down.setAttribute("aria-label", "Decrease digit");
      const hint = document.createElement("small"); hint.textContent = String(index + 1).padStart(2, "0");
      up.addEventListener("click", () => this.changeDigit(index, 1));
      down.addEventListener("click", () => this.changeDigit(index, -1));
      wheel.addEventListener("wheel", event => {
        event.preventDefault();
        this.changeDigit(index, event.deltaY < 0 ? 1 : -1);
      }, { passive: false });
      wheel.append(up, value, down, hint);
      this.container.appendChild(wheel);
      this.wheels.push(value);
    });
  }

  changeDigit(index, amount) {
    this.digits[index] = (this.digits[index] + amount + 10) % 10;
    this.wheels[index].textContent = this.digits[index];
  }

  setValue(number) {
    const value = String(number).padStart(this.digitCount, "0").slice(-this.digitCount);
    this.digits = value.split("").map(Number);
    this.digits.forEach((digit, index) => { this.wheels[index].textContent = digit; });
  }

  getValue() { return Number(this.digits.join("")); }
};
