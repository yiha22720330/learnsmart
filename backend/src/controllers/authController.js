
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

// ===============================
// COOKIE OPTIONS
// ===============================
const cookieOptions = {
  httpOnly: true,
  secure: false, // true when using HTTPS in production
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

// ===============================
// REGISTER USER
// ===============================
export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  // Check required fields
  if (!name || !email || !password) {
    return res.status(400).json({
      message: "Please fill in all fields",
    });
  }

  // Check if email already exists
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return res.status(400).json({
      message: "Email already exists",
    });
  }

  // Create user
  const user = await User.create({
    name,
    email,
    password,
  });

  // Generate JWT
  const token = generateToken(user._id);

  // Store JWT inside HTTP-only cookie
  res.cookie("token", token, cookieOptions);

  // Send user information to React
  // JWT is NOT sent to React
  res.status(201).json({
    _id: user._id,
    name: user.name,
    email: user.email,
  });
};

// ===============================
// LOGIN USER
// ===============================
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  // Find user
  const user = await User.findOne({ email });

  // Check user and password
  if (user && (await user.matchPassword(password))) {

    // Generate JWT
    const token = generateToken(user._id);

    // Store JWT inside HTTP-only cookie
    res.cookie("token", token, cookieOptions);

    // Send user information to React
    // JWT is NOT returned
    return res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
    });
  }

  return res.status(401).json({
    message: "Invalid email or password",
  });
};

// ===============================
// GET CURRENT USER
// ===============================
export const getMe = async (req, res) => {
  // protect middleware already found the user
  // and stored it inside req.user

  res.status(200).json({
    _id: req.user._id,
    name: req.user.name,
    email: req.user.email,
  });
};

// ===============================
// LOGOUT USER
// ===============================
export const logoutUser = (req, res) => {

  // Clear authentication cookie
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });

  res.json({
    message: "Logged out successfully",
  });
};

