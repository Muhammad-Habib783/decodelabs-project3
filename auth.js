const argon2 = require("argon2");
const jwt = require("jsonwebtoken");
const secret = process.env.JWT_SECRET; // loaded from .env

// temporary in-memory user storage
let users = [];

// Register user
async function register(req, res) {
  const { email, password } = req.body;
  const hashedPassword = await argon2.hash(password);
  users.push({ email, password: hashedPassword });
  res.json({ message: "User registered successfully" });
}

// Login user
async function login(req, res) {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const valid = await argon2.verify(user.password, password);
  if (!valid) return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign({ email }, secret, { expiresIn: "1h" });
  res.json({ token });
}

module.exports = { register, login, users };
