const express = require("express");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
app.use(express.json());

// Routes
const { register, login } = require("./auth");
const authMiddleware = require("./middleware");

app.get("/", (req, res) => {
  res.send("Secure Auth System Running...");
});

app.post("/register", register);
app.post("/login", login);

app.get("/dashboard", authMiddleware, (req, res) => {
  res.json({ message: `Welcome ${req.user.email}, secure data unlocked!` });
});

app.listen(3000, () => console.log("Server running on port 3000"));
