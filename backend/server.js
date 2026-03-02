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
  password: "",
  database: "crud",
});

db.connect((err) => {
  if (err) {
    console.log("DB connection error:", err);
    return;
  }
  console.log("DB connected!");
});

// Get all users
app.get("/", (req, res) => {
  const sql = "SELECT * FROM users";
  db.query(sql, (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json(data);
  });
});

// Get one user by id
app.get("/user/:id", (req, res) => {
  const sql = "SELECT * FROM users WHERE id = ?";
  db.query(sql, [req.params.id], (err, data) => {
    if (err) return res.status(500).json(err);
    if (data.length === 0) return res.status(404).json({ message: "Not found" });
    return res.json(data[0]);
  });
});

// Create user
app.post("/create", (req, res) => {
  const sql = "INSERT INTO users (`name`,`phone`,`email`) VALUES (?)";
  const values = [req.body.name, req.body.phone, req.body.email];

  db.query(sql, [values], (err) => {
    if (err) return res.status(500).json(err);
    return res.json({ status: "success" });
  });
});

// Update user
app.put("/update/:id", (req, res) => {
  const sql = "UPDATE users SET `name`=?, `phone`=?, `email`=? WHERE id=?";
  const values = [req.body.name, req.body.phone, req.body.email, req.params.id];

  db.query(sql, values, (err) => {
    if (err) return res.status(500).json(err);
    return res.json({ status: "success" });
  });
});

// Delete user
app.delete("/delete/:id", (req, res) => {
  const sql = "DELETE FROM users WHERE id = ?";
  db.query(sql, [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    return res.json({ status: "success" });
  });
});

app.listen(8081, () => {
  console.log("Server running on http://localhost:8081");
});
