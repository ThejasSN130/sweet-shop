const User = require("../models/user");
const jwt = require("jsonwebtoken");

// Sample users for testing
let sampleUsers = [
  {
    _id: "1",
    username: "admin",
    email: "admin@example.com",
    password: "admin123",
    role: "admin",
  },
  {
    _id: "2",
    username: "user",
    email: "user@example.com",
    password: "user123",
    role: "user",
  },
];

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET || "fallback-secret", {
    expiresIn: "1h",
  });
};

exports.registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const userExists = sampleUsers.find((user) => user.email === email);
    if (userExists)
      return res.status(400).json({ message: "User already exists" });

    const newUser = {
      _id: Date.now().toString(),
      username,
      email,
      password, // In real app, this would be hashed
      role: "user",
    };

    sampleUsers.push(newUser);
    res.status(201).json({
      id: newUser._id,
      username: newUser.username,
      email: newUser.email,
      role: newUser.role,
      token: generateToken(newUser._id, newUser.role),
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = sampleUsers.find(
      (u) => u.email === email && u.password === password
    );
    if (user) {
      res.json({
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        token: generateToken(user._id, user.role),
      });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
