

const display = document.querySelector(".display");

//  all calculator buttons

const buttons = document.querySelectorAll(".buttons button");

// Calculator variables

let currentInput = "0";

let previousInput = null;

let operator = null;

let waitingForOperand = false;

// Update the display

function updateDisplay() {

  display.textContent = currentInput;

}
function inputNumber(number) {

  if (waitingForOperand) {

    currentInput = number;

    waitingForOperand = false;

  } else {

    currentInput =

      currentInput === "0"

        ? number

        : currentInput + number;

  }

  updateDisplay();

}

function inputDecimal() {

  if (waitingForOperand) {

    currentInput = "0.";

    waitingForOperand = false;

    updateDisplay();

    return;

  }

  if (!currentInput.includes(".")) {

    currentInput += ".";

  }

  updateDisplay();

}
function performCalculation() {
  const firstNumber = Number(previousInput);
  const secondNumber = Number(currentInput);
  let result;
  switch (operator) {
    case "+":
      result = firstNumber + secondNumber;
      break;
    case "-":
      result = firstNumber - secondNumber;
      break;
    case "*":
      result = firstNumber * secondNumber;
      break;
    case "/":
      if (secondNumber === 0) {
        currentInput = "Error";
        previousInput = null;
        operator = null;
        waitingForOperand = true;
        updateDisplay();
        return;
      }
      result = firstNumber / secondNumber;
      break;
    default:
      return;
  }
  currentInput = String(
    Number(result.toPrecision(12))
  );
  previousInput = null;
  operator = null;
  waitingForOperand = true;
  updateDisplay();
}

function chooseOperator(nextOperator) {
  if (operator !== null && !waitingForOperand) {
    performCalculation();
  }
  previousInput = currentInput;
  operator = nextOperator;
  waitingForOperand = true;
}


//del percentage functions
function clearCalculator() {
  currentInput = "0";
  previousInput = null;
  operator = null;
  waitingForOperand = false;
  updateDisplay();
}

function deleteNumber() {
  if (waitingForOperand) return;
  if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);
  } else {
    currentInput = "0";
  }
  updateDisplay();
}

function calculatePercentage() {
  currentInput = String(Number(currentInput) / 100);
  updateDisplay();
}



buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent.trim();
    if (value >= "0" && value <= "9") {
      inputNumber(value);
    }
    else if (value === ".") {
      inputDecimal();
    }
    else if (value === "AC") {
      clearCalculator();
    }
    else if (value === "DEL") {
      deleteNumber();
    }
    else if (value === "%") {
      calculatePercentage();
    }
    else if (value === "=") {
      performCalculation();
    }
    else if (["+", "-", "×", "÷"].includes(value)) {
      const operators = {
        "+": "+",
        "-": "-",
        "×": "*",
        "÷": "/"
      };
      chooseOperator(operators[value]);
    }
  });
});

