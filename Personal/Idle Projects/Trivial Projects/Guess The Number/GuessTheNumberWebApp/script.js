/* Game controller: setup, round flow, validation and UI updates */
(() => {
  const $ = id => document.getElementById(id);
  const setupPanel = $("setupPanel");
  const gamePanel = $("gamePanel");
  const resultPanel = $("resultPanel");
  let secretNumber = null;
  let startNumber = 0;
  let endNumber = 0;
  let attemptLimit = null;
  let attemptCounter = new AttemptCounter();
  let locker = null;
  let tracker = null;
  let meter = null;
  let trackerEnabled = true;
  let meterEnabled = true;

  $("limitToggle").addEventListener("change", event => {
    $("limitField").classList.toggle("hidden", !event.target.checked);
  });

  $("startGameButton").addEventListener("click", startGame);
  $("newGameButton").addEventListener("click", returnToSetup);
  $("playAgainButton").addEventListener("click", returnToSetup);
  $("guessButton").addEventListener("click", submitGuess);

  function readWholeNumber(input, label) {
    const raw = input.value.trim();
    const value = Number(raw);
    if (raw === "" || !Number.isSafeInteger(value) || value < 0) {
      Toaster.show(`${label} must be a whole number zero or greater.`);
      input.focus();
      return null;
    }
    return value;
  }

  function startGame() {
    const start = readWholeNumber($("startInput"), "Starting point");
    if (start === null) return;
    const end = readWholeNumber($("endInput"), "Ending point");
    if (end === null) return;
    if (end <= start) {
      Toaster.show("Ending point must be greater than the starting point.");
      $("endInput").focus();
      return;
    }

    const limitOn = $("limitToggle").checked;
    let limit = null;
    if (limitOn) {
      limit = readWholeNumber($("attemptLimitInput"), "Attempt limit");
      if (limit === null) return;
      if (limit < 1) {
        Toaster.show("Attempt limit must be at least 1.");
        $("attemptLimitInput").focus();
        return;
      }
    }

    startNumber = start;
    endNumber = end;
    attemptLimit = limit;
    trackerEnabled = $("trackerToggle").checked;
    meterEnabled = $("closenessToggle").checked;
    secretNumber = Math.floor(Math.random() * (endNumber - startNumber + 1)) + startNumber;
    attemptCounter.reset();
    tracker = new RangeTracker(startNumber, endNumber);

    $("startDisplay").textContent = startNumber.toLocaleString();
    $("endDisplay").textContent = endNumber.toLocaleString();
    $("rangeDisplay").textContent = (endNumber - startNumber).toLocaleString();
    $("attemptDisplay").textContent = "0";
    $("attemptLimitDisplay").textContent = attemptLimit ? `of ${attemptLimit}` : "UNLIMITED";
    $("trackerSection").classList.toggle("hidden", !trackerEnabled);
    $("closenessSection").classList.toggle("hidden", !meterEnabled);

    const digitCount = String(endNumber).length;
    locker = new CombinationLocker($("locker"), digitCount);
    meter = new ClosenessMeter($("spectrumPin"), $("closenessStatus"), startNumber, endNumber);
    updateTracker(tracker.getState());
    setFeedback("The secret number is waiting. Make your first guess!", "");
    setupPanel.classList.add("hidden");
    resultPanel.classList.add("hidden");
    gamePanel.classList.remove("hidden");
    $("guessButton").disabled = false;
    $("guessButton").classList.remove("disabled-button");
  }

  function submitGuess() {
    if (!locker || secretNumber === null) return;
    const guess = locker.getValue();
    if (guess < startNumber || guess > endNumber) {
      Toaster.show(`Your guess must be between ${startNumber.toLocaleString()} and ${endNumber.toLocaleString()}.`);
      return;
    }

    const attempts = attemptCounter.increment();
    $("attemptDisplay").textContent = attempts;
    if (meterEnabled) meter.update(guess, secretNumber);

    if (guess === secretNumber) {
      finishGame(true, attempts);
      return;
    }

    if (trackerEnabled) updateTracker(tracker.update(guess, secretNumber));
    if (attemptLimit !== null && attempts >= attemptLimit) {
      finishGame(false, attempts);
      return;
    }

    if (guess < secretNumber) {
      setFeedback("Too low — the secret number is higher. Try again!", "low");
    } else {
      setFeedback("Too high — the secret number is lower. Try again!", "high");
    }
    $("guessButton").animate(
      [{ transform: "translateY(0)" }, { transform: "translateY(-2px)" }, { transform: "translateY(0)" }],
      { duration: 220 }
    );
  }

  function updateTracker(state) {
    $("trackerLow").textContent = state.low.toLocaleString();
    $("trackerHigh").textContent = state.high.toLocaleString();
    $("trackerWidth").textContent = `${state.width.toLocaleString()} units`;
    const originalWidth = endNumber - startNumber;
    const remaining = originalWidth === 0 ? 0 : (state.width / originalWidth) * 100;
    $("trackerFill").style.width = `${Math.max(0, Math.min(100, remaining))}%`;
  }

  function setFeedback(message, direction) {
    $("feedbackText").textContent = message;
    $("feedback").classList.remove("is-high", "is-low");
    if (direction) $("feedback").classList.add(direction === "high" ? "is-high" : "is-low");
  }

  function finishGame(won, attempts) {
    gamePanel.classList.add("hidden");
    resultPanel.classList.remove("hidden");
    $("resultSymbol").textContent = won ? "✓" : "×";
    $("resultEyebrow").textContent = won ? "COMBINATION CRACKED" : "ROUND OVER";
    $("resultTitle").textContent = won ? "Brilliant work!" : "Good try!";
    $("resultMessage").textContent = won
      ? `You found the secret number in ${attempts} ${attempts === 1 ? "attempt" : "attempts"}.`
      : `You used all ${attemptLimit} attempts. The secret number was:`;
    $("resultNumber").textContent = secretNumber.toLocaleString();
    if (won) celebrate();
  }

  function celebrate() {
    const layer = $("confettiLayer");
    layer.innerHTML = "";
    for (let i = 0; i < 65; i++) {
      const piece = document.createElement("i");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = ["#b9f36b", "#70c9ff", "#ffb46b", "#c49bff", "#fff"][i % 5];
      piece.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
      piece.style.animationDelay = `${Math.random() * .7}s`;
      layer.appendChild(piece);
    }
    window.setTimeout(() => { layer.innerHTML = ""; }, 3500);
  }

  function returnToSetup() {
    secretNumber = null;
    locker = null;
    tracker = null;
    meter = null;
    resultPanel.classList.add("hidden");
    gamePanel.classList.add("hidden");
    setupPanel.classList.remove("hidden");
  }
})();
