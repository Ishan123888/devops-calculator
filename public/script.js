const display = document.getElementById("display");
const message = document.getElementById("message");
const buttons = document.querySelector(".buttons");

let currentInput = "0";
let firstNumber = null;
let selectedOperator = null;
let waitingForSecondNumber = false;

function updateDisplay() {
  display.value = currentInput;
}

function clearCalculator() {
  currentInput = "0";
  firstNumber = null;
  selectedOperator = null;
  waitingForSecondNumber = false;
  message.textContent = "";
  updateDisplay();
}

function enterNumber(number) {
  message.textContent = "";

  if (waitingForSecondNumber) {
    currentInput = number;
    waitingForSecondNumber = false;
  } else {
    currentInput = currentInput === "0" ? number : currentInput + number;
  }

  updateDisplay();
}

function enterDecimal() {
  if (waitingForSecondNumber) {
    currentInput = "0";
    waitingForSecondNumber = false;
  }

  if (!currentInput.includes(".")) {
    currentInput += ".";
  }

  updateDisplay();
}

function chooseOperator(operator) {
  firstNumber = Number(currentInput);
  selectedOperator = operator;
  waitingForSecondNumber = true;
  message.textContent = "";
}

async function calculateResult() {
  if (firstNumber === null || selectedOperator === null) {
    return;
  }

  const secondNumber = Number(currentInput);

  try {
    const response = await fetch("/calculate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        num1: firstNumber,
        operator: selectedOperator,
        num2: secondNumber
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Calculation failed");
    }

    currentInput = String(data.result);
    updateDisplay();

    firstNumber = null;
    selectedOperator = null;
    waitingForSecondNumber = true;
  } catch (error) {
    message.textContent = error.message;
  }
}

function deleteLastCharacter() {
  if (waitingForSecondNumber) return;

  currentInput = currentInput.length > 1
    ? currentInput.slice(0, -1)
    : "0";

  updateDisplay();
}

buttons.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const action = button.dataset.action;
  const value = button.dataset.value;

  if (action === "number") enterNumber(value);
  if (action === "decimal") enterDecimal();
  if (action === "operator") chooseOperator(value);
  if (action === "equals") calculateResult();
  if (action === "clear") clearCalculator();
  if (action === "delete") deleteLastCharacter();
});

updateDisplay();