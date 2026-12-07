const request = require("supertest");
const express = require("express");
const path = require("path");
const { calculate } = require("../src/calculator");

const app = express();

app.use(express.json());

app.post("/calculate", (req, res) => {
  const { num1, operator, num2 } = req.body;

  if (
    typeof num1 !== "number" ||
    typeof num2 !== "number" ||
    typeof operator !== "string"
  ) {
    return res.status(400).json({
      error: "Please provide two numbers and an operator.",
    });
  }

  try {
    const result = calculate(num1, operator, num2);
    res.json({ result });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

describe("POST /calculate API", () => {
  test("returns the result of a valid calculation", async () => {
    const response = await request(app)
      .post("/calculate")
      .send({ num1: 7, operator: "+", num2: 5 });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ result: 12 });
  });

  test("returns an error for division by zero", async () => {
    const response = await request(app)
      .post("/calculate")
      .send({ num1: 10, operator: "/", num2: 0 });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: "Cannot divide by zero",
    });
  });

  test("rejects invalid request data", async () => {
    const response = await request(app)
      .post("/calculate")
      .send({ num1: "seven", operator: "+", num2: 5 });

    expect(response.status).toBe(400);
  });
});