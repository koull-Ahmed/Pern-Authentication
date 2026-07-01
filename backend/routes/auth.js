import express from "express";
import bcrypt from "bcrypt";
import pool from "../config/db.js";
import jwt from "jsonwebtoken";
import { protect } from "../middleware/auth.js";

const router = express.Router();

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production", 
  sameSite: "Strict",
  maxAge: 20 * 24 * 60 * 60 * 1000, // 20 days
};

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

// REGISTER
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Please provide all required fields" });
  }

  const existuser = await pool.query("SELECT email FROM public.users WHERE email = $1", [email]);
  if (existuser.rows.length > 0) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedpassword = await bcrypt.hash(password, 10);

  const newuser = await pool.query(
    "INSERT INTO public.users (name, email, password) VALUES ($1, $2, $3) RETURNING id, email, name",
    [name, email, hashedpassword]
  );

  const token = generateToken(newuser.rows[0].id);
  res.cookie("token", token, cookieOptions);

  return res.status(201).json({ user: newuser.rows[0] });
});

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Please provide all required fields" });
  }

  const userData = await pool.query("SELECT * FROM public.users WHERE email = $1", [email]);
  if (userData.rows.length === 0) {
    return res.status(400).json({ message: "Invalid User" });
  }

  const user = userData.rows[0];
  const ismatch = await bcrypt.compare(password, user.password);

  if (!ismatch) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const token = generateToken(user.id);
  res.cookie("token", token, cookieOptions);

  res.json({ user: { id: user.id, name: user.name, email: user.email } });
});

// GET CURRENT USER
router.get("/me", protect, async (req, res) => {
  res.json(req.user);
});

// LOGOUT
router.post("/logout", (req, res) => {
  res.cookie("token", "", { ...cookieOptions, maxAge: 1 });
  res.json({ message: "Logged out successfully" });
});

export default router;
