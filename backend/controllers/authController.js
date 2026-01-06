import User from "../models/User.js";
import jwt from "jsonwebtoken";

// REGISTER (no password required)
export const register = async (req, res) => {
  const { name, email, role } = req.body;

  try {
    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Create new user
    user = new User({ name, email, role });
    await user.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error("Register Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// LOGIN (email only)
export const login = async (req, res) => {
  const { email } = req.body;

  try {
    let user = await User.findOne({ email });

    // If user does not exist, auto-create with default role
    if (!user) {
      user = new User({ name: "New User", email, role: "student" });
      await user.save();
    }

    // Generate JWT
    const token = jwt.sign(
  { id: user._id, email: user.email, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: "1h" }
);


    res.json({ token });
  } catch (error) {
    console.error("Login Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

