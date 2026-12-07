
const request = require("supertest");
const express = require("express");
const { calculate } = require("../src/calculator");

const app = express();

app.use(express.json());

// Health Check API
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    service: "devops-calculator",
    timestamp: new Date().toISOString(),
  });
});

// Calculator API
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

// Health Check Tests
describe("GET /health API", () => {
  test("returns healthy status", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);
    expect(response.body.status).toBe("healthy");
    expect(response.body.service).toBe("devops-calculator");
    expect(response.body.timestamp).toBeDefined();
  });
});

// Calculator Tests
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
