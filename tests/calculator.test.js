const { calculate } = require("../src/calculator");

describe("Calculator", () => {
  test("adds two numbers", () => {
    expect(calculate(7, "+", 5)).toBe(12);
  });

  test("subtracts two numbers", () => {
    expect(calculate(9, "-", 4)).toBe(5);
  });

  test("multiplies two numbers", () => {
    expect(calculate(6, "*", 3)).toBe(18);
  });

  test("divides two numbers", () => {
    expect(calculate(12, "/", 4)).toBe(3);
  });

  test("throws an error when dividing by zero", () => {
    expect(() => calculate(10, "/", 0)).toThrow(
      "Cannot divide by zero"
    );
  });
});