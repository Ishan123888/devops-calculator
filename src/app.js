const express = require("express");
const path = require("path");
const { calculate } = require("./calculator");
const client = require("prom-client");

const app = express();
const PORT = process.env.PORT || 3000;

// Prometheus metrics setup
const register = new client.Registry();

client.collectDefaultMetrics({ register });

const httpRequestsTotal = new client.Counter({
  name: "http_requests_total",
  help: "Total number of HTTP requests",
  labelNames: ["method", "route", "status_code"],
  registers: [register],
});

app.use(express.json());

// Serve the frontend files
app.use(express.static(path.join(__dirname, "../public")));

// Count incoming HTTP requests
app.use((req, res, next) => {
  res.on("finish", () => {
    httpRequestsTotal.inc({
      method: req.method,
      route: req.path,
      status_code: String(res.statusCode),
    });
  });

  next();
});

// Prometheus metrics endpoint
app.get("/metrics", async (req, res) => {
  res.set("Content-Type", register.contentType);
  res.end(await register.metrics());
});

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

app.listen(PORT, () => {
  console.log(`Calculator server running at http://localhost:${PORT}`);
});