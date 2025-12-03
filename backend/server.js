// server.js
const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const fs = require("fs");
const bcrypt = require("bcrypt");

const app = express();
app.use(cors());
app.use(express.json());

// ---------------- DATABASE ----------------
const db = new sqlite3.Database("./database.db");

// Run schema
const schema = fs.readFileSync("./schema.sql", "utf8");
db.exec(schema, (err) => {
  if (err) console.error("Error initializing database:", err.message);
  else console.log("Database initialized.");
});

// ---------------- USERS ----------------

// Register
app.post("/register", async (req, res) => {
  const { username, password, role } = req.body;
  if (!username || !password || !role)
    return res.status(400).json({ error: "All fields required" });

  try {
    const hashed = await bcrypt.hash(password, 10);
    const stmt = db.prepare(
      "INSERT INTO users (username, password, role) VALUES (?,?,?)"
    );
    stmt.run(username, hashed, role, function (err) {
      if (err) {
        if (err.message.includes("UNIQUE"))
          return res.status(400).json({ error: "Username already exists" });
        return res.status(500).json({ error: err.message });
      }
      res.json({ id: this.lastID, username, role });
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ error: "All fields required" });

  db.get("SELECT * FROM users WHERE username = ?", [username], async (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!user) return res.status(400).json({ error: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ error: "Incorrect password" });

    res.json({ id: user.id, username: user.username, role: user.role });
  });
});

// ---------------- JOBS ----------------

// Get all jobs
app.get("/jobs", (req, res) => {
  db.all("SELECT * FROM jobs ORDER BY created_at DESC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Add job
app.post("/jobs", (req, res) => {
  const { title, employer, description, location } = req.body;
  if (!title || !employer || !description || !location)
    return res.status(400).json({ error: "All fields required" });

  const stmt = db.prepare(
    "INSERT INTO jobs (title, employer, description, location) VALUES (?,?,?,?)"
  );
  stmt.run(title, employer, description, location, function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, title, employer, description, location });
  });
});

// ---------------- DEFAULT ROUTE ----------------
app.get("/", (req, res) => {
  res.send("Backend is running! Use /register, /login, /jobs endpoints.");
});

// ---------------- START SERVER ----------------
const PORT = 5001;
app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`));
