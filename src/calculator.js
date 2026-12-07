function calculate(num1, operator, num2) {
  switch (operator) {
    case "+":
      return num1 + num2;

    case "-":
      return num1 - num2;

    case "*":
      return num1 * num2;

    case "/":
      if (num2 === 0) {
        throw new Error("Cannot divide by zero");
      }
      return num1 / num2;

    default:
      throw new Error("Invalid operator");
  }
}

module.exports = { calculate };