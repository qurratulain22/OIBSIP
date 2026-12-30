
// ===== Elements =====

const form = document.getElementById("converter-form");
const tempInput = document.getElementById("temp-input");
const unitSelect = document.getElementById("unit-select");

const errorEl = document.getElementById("error-message");
const hintEl = document.getElementById("result-hint");

const resultC = document.getElementById("result-c");
const resultF = document.getElementById("result-f");
const resultK = document.getElementById("result-k");

// ===== Constants =====

const ABSOLUTE_ZERO_C = -273.15;
const EPSILON = 1e-9;

const NUMERIC_PATTERN = /^[-+]?(\d+\.?\d*|\.\d+)$/;

const UNIT_NAMES = {
  C: "°C",
  F: "°F",
  K: "K"
};

// ===== Conversion =====

function toCelsius(value, unit) {

  if (unit === "F") {
    return (value - 32) * 5 / 9;
  }

  if (unit === "K") {
    return value - 273.15;
  }

  return value;
}

function fromCelsius(celsius) {

  return {
    C: celsius,
    F: celsius * 9 / 5 + 32,
    K: celsius + 273.15
  };
}

// ===== Number Formatting =====

function formatNumber(number) {

  const cleaned = Math.abs(number) < 0.005 ? 0 : number;

  return cleaned.toFixed(2);
}

// ===== Error Handling =====

function showError(message) {

  errorEl.textContent = message;
  errorEl.classList.remove("hidden");
}

function hideError() {

  errorEl.textContent = "";
  errorEl.classList.add("hidden");
}

// ===== Results =====

function updateResult(element, value, unit) {

  element.textContent = `${formatNumber(value)} ${unit}`;

  element.classList.remove("updated");

  // Restart animation
  void element.offsetWidth;

  element.classList.add("updated");
}

function showResults(celsius) {

  const converted = fromCelsius(celsius);

  updateResult(resultC, converted.C, UNIT_NAMES.C);
  updateResult(resultF, converted.F, UNIT_NAMES.F);
  updateResult(resultK, converted.K, UNIT_NAMES.K);

  hintEl.textContent = "Conversion completed successfully.";
  hintEl.classList.remove("hidden");
}

function resetResults() {

  resultC.textContent = "--";
  resultF.textContent = "--";
  resultK.textContent = "--";

  hintEl.textContent = "Your converted values will appear here.";
  hintEl.classList.remove("hidden");
}

// ===== Form Submission =====

form.addEventListener("submit", function(event) {

  event.preventDefault();

  const raw = tempInput.value.trim();

  // Empty input

  if (raw === "") {

    showError("Please enter a temperature value.");
    resetResults();

    return;
  }

  // Invalid number

  if (!NUMERIC_PATTERN.test(raw)) {

    showError(
      "Invalid temperature. Please enter a valid number, such as 25 or -10.5."
    );

    resetResults();

    return;
  }

  const value = Number(raw);
  const unit = unitSelect.value;

  if (!Number.isFinite(value)) {

    showError("Please enter a valid finite temperature.");
    resetResults();

    return;
  }

  // Convert to Celsius first

  const celsius = toCelsius(value, unit);

  // Absolute zero validation

  if (celsius < ABSOLUTE_ZERO_C - EPSILON) {

    showError(
      `${value} ${UNIT_NAMES[unit]} is below absolute zero. ` +
      "The lowest physically possible temperature is −273.15 °C."
    );

    resetResults();

    return;
  }

  // Successful conversion

  hideError();
  showResults(celsius);

});

// Clear error when typing

tempInput.addEventListener("input", function() {

  hideError();

});
