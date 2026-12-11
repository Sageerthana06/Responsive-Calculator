const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

let currentInput = "0";
let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;

function updateDisplay() {
  display.value = currentInput;
}

function inputNumber(number) {
  if (waitingForSecondNumber) {
    currentInput = number;
    waitingForSecondNumber = false;
  } else {
    currentInput = currentInput === "0" ? number : currentInput + number;
  }

  updateDisplay();
}

function inputDecimal() {
  if (waitingForSecondNumber) {
    currentInput = "0.";
    waitingForSecondNumber = false;
  } else if (!currentInput.includes(".")) {
    currentInput += ".";
  }

  updateDisplay();
}

function chooseOperator(selectedOperator) {
  const inputValue = parseFloat(currentInput);

  if (operator && !waitingForSecondNumber) {
    calculate();
  } else {
    firstNumber = inputValue;
  }

  operator = selectedOperator;
  waitingForSecondNumber = true;
}

function calculate() {
  if (operator === null || waitingForSecondNumber) return;

  const secondNumber = parseFloat(currentInput);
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
        firstNumber = null;
        operator = null;
        waitingForSecondNumber = true;
        updateDisplay();
        return;
      }
      result = firstNumber / secondNumber;
      break;
  }

  currentInput = String(Number(result.toPrecision(12)));
  firstNumber = null;
  operator = null;
  waitingForSecondNumber = true;

  updateDisplay();
}

function clearCalculator() {
  currentInput = "0";
  firstNumber = null;
  operator = null;
  waitingForSecondNumber = false;

  updateDisplay();
}

function deleteNumber() {
  if (waitingForSecondNumber || currentInput === "Error") {
    currentInput = "0";
    waitingForSecondNumber = false;
  } else {
    currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : "0";
  }

  updateDisplay();
}

function percentage() {
  currentInput = String(parseFloat(currentInput) / 100);
  updateDisplay();
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;
    const action = button.dataset.action;

    if (action === "clear") {
      clearCalculator();
    } else if (action === "delete") {
      deleteNumber();
    } else if (action === "percent") {
      percentage();
    } else if (action === "calculate") {
      calculate();
    } else if (["+", "-", "*", "/"].includes(value)) {
      chooseOperator(value);
    } else if (value === ".") {
      inputDecimal();
    } else if (value !== undefined) {
      inputNumber(value);
    }
  });
});

updateDisplay();
