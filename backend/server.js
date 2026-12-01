
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: "http://localhost:3000"
}));

app.use(express.json());

// Welcome API
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to Voyago AI API"
  });
});

// Health Check API
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    status: "Server is running"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Voyago AI Backend running on port ${PORT}`);
});
