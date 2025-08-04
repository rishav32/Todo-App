import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import User from '../models/userModels.js';

const generateAccessToken = (user) => {
  return jwt.sign({ id: user._id, role: user.role }, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: process.env.ACCESS_TOKEN_EXPIRE,  // this tell about wen token expire
  });
};

const generateRefreshToken = (user) => {
  return jwt.sign({ id: user._id }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: process.env.REFRESH_TOKEN_EXPIRE,
  });
};

export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    console.log("body herer",req.body)
    const existingUser = await User.findOne({ email });
    console.log("existingUser",existingUser)
    if (existingUser) return res.status(400).json({ message: "user already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,  // make sure your schema uses 'password', not 'Password'
      role,
    });

    res.status(201).json({ message: "Registered successfully", user: newUser });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Registration failed" });
  }
};




export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid email or password" });

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    res.status(200).json({message: "Login successful", accessToken, refreshToken,});
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Login failed" });
  }
};



export const refreshAccessToken = (req, res) => {
  const { token } = req.body;
  if (!token) return res.status(401).json({ message: "Refresh token required" });

  jwt.verify(token, process.env.REFRESH_TOKEN_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ message: "Invalid refresh token" });

    const accessToken = generateAccessToken({ _id: decoded.id });
    res.json({ accessToken });
  });
};


