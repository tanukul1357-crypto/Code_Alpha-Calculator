const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";

// Button Click Events
buttons.forEach(button => {
  button.addEventListener("click", () => {

    const value = button.textContent;

    // Clear Screen
    if (value === "C") {
      clearDisplay();
    }

    // Delete Last Character
    else if (value === "⌫") {
      deleteLast();
    }

    // Calculate Result
    else if (value === "=") {
      calculateResult();
    }

    // Add Values to Display
    else {
      appendValue(value);
    }

  });
});

// Append Value
function appendValue(value) {
  currentInput += value;
  display.value = currentInput;
}

// Clear Display
function clearDisplay() {
  currentInput = "";
  display.value = "";
}

// Delete Last Character
function deleteLast() {
  currentInput = currentInput.slice(0, -1);
  display.value = currentInput;
}

// Calculate Result
function calculateResult() {
  try {
    currentInput = eval(currentInput).toString();
    display.value = currentInput;
  } catch {
    display.value = "Error";
    currentInput = "";
  }
}

// Keyboard Support
document.addEventListener("keydown", (event) => {

  const key = event.key;

  // Numbers and Operators
  if (
    (key >= "0" && key <= "9") ||
    ["+", "-", "*", "/", ".", "%"].includes(key)
  ) {
    appendValue(key);
  }

  // Enter Key
  else if (key === "Enter") {
    calculateResult();
  }

  // Backspace Key
  else if (key === "Backspace") {
    deleteLast();
  }

  // Escape Key
  else if (key === "Escape") {
    clearDisplay();
  }

});