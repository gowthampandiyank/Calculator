const display = document.getElementById("display");
const clickSound = document.getElementById("click-sound");

function playClick() {
  if (!clickSound) return;
  try {
    clickSound.currentTime = 0;
    clickSound.play();
  } catch (e) {
    // ignore if browser blocks autoplay
  }
}

function setDisplayValue(value) {
  if (Number.isNaN(value) || !isFinite(value)) {
    display.value = "Error";
  } else {
    display.value = value;
  }
}

/* Basic operations */

function appendValue(value) {
  playClick();
  if (display.value === "Error") display.value = "";
  display.value += value;
}

function clearDisplay() {
  playClick();
  display.value = "";
}

function deleteLast() {
  playClick();
  display.value = display.value.slice(0, -1);
}

function calculate() {
  playClick();
  if (!display.value) return;
  try {
    // still using eval for simple arithmetic
    const result = eval(display.value);
    setDisplayValue(result);
  } catch (error) {
    display.value = "Error";
  }
}

/* Extra functions */

function percent() {
  playClick();
  const value = parseFloat(display.value);
  if (isNaN(value)) return;
  setDisplayValue(value / 100);
}

function sqrtValue() {
  playClick();
  const value = parseFloat(display.value);
  if (isNaN(value)) return;
  if (value < 0) {
    display.value = "Error";
    return;
  }
  setDisplayValue(Math.sqrt(value));
}

function squareValue() {
  playClick();
  const value = parseFloat(display.value);
  if (isNaN(value)) return;
  setDisplayValue(value * value);
}

// NOTE: Using degrees for trig functions

function sinValue() {
  playClick();
  const value = parseFloat(display.value);
  if (isNaN(value)) return;
  const radians = (value * Math.PI) / 180;
  setDisplayValue(Math.sin(radians));
}

function cosValue() {
  playClick();
  const value = parseFloat(display.value);
  if (isNaN(value)) return;
  const radians = (value * Math.PI) / 180;
  setDisplayValue(Math.cos(radians));
}

function tanValue() {
  playClick();
  const value = parseFloat(display.value);
  if (isNaN(value)) return;
  const radians = (value * Math.PI) / 180;
  setDisplayValue(Math.tan(radians));
}

/* Optional: basic keyboard support */

document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (!isNaN(key) || "+-*/.".includes(key)) {
    appendValue(key);
  } else if (key === "Enter") {
    e.preventDefault();
    calculate();
  } else if (key === "Backspace") {
    deleteLast();
  } else if (key === "Escape") {
    clearDisplay();
  }
});
