const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "yourpassword",
  database: "expense_tracker"
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed");
  } else {
    console.log("Connected to MySQL");
  }
});

// API to insert expense
app.post("/add-expense", (req, res) => {
  const { amount, category } = req.body;

  const sql = "INSERT INTO expenses (amount, category) VALUES (?, ?)";

  db.query(sql, [amount, category], (err, result) => {
    if (err) {
      res.send("Error inserting data");
    } else {
      res.send("Expense added successfully");
    }
  });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});