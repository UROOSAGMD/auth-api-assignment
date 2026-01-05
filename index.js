 import express from "express";

const app = express();
app.use(express.json());

// Array-based storage  
const users = [];

// Email validation function
function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// REGISTER ROUTE //

app.post("/register", (req, res) => {
  const { email, password } = req.body;

  // Validation

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ message: "Invalid email format" });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters" });
  }

  // Check if email already exists

  const userExists = users.find(user => user.email === email);
  if (userExists) {
    return res.status(409).json({ message: "Email already registered" });
  }

  // Save user

  users.push({ email, password });

  res.status(201).json({
    message: "User registered successfully",
    users
  });
});

// LOGIN ROUTE//

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Validation
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  // Check credentials
  const user = users.find(
    user => user.email === email && user.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  res.json({
    message: "Login successful",
    user: { email: user.email }
  });
});

 

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
