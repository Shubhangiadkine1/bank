const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const generateAccountNumber = require("../utils/generateAccountNumber");

exports.register = async (req, res) => {
  const { name, email, phone, password, aadhaarNumber, panNumber, accountType } = req.body;

  const aadhaarRegex = /^[0-9]{12}$/;
  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

  if (!aadhaarRegex.test(aadhaarNumber))
    return res.status(400).json({ message: "Invalid Aadhaar Number" });

  if (!panRegex.test(panNumber))
    return res.status(400).json({ message: "Invalid PAN Number" });

  const existing = await User.findOne({ $or: [{ email }, { aadhaarNumber }, { panNumber }] });
  if (existing) return res.status(400).json({ message: "User already exists" });

  const hashedPassword = await bcrypt.hash(password, 10);

  await User.create({
    name,
    email,
    phone,
    password: hashedPassword,
    aadhaarNumber,
    panNumber,
    accountType,
    accountNumber: generateAccountNumber(),
  });

  res.status(201).json({ message: "Registered. Awaiting KYC approval." });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

  res.json({
    token,
    user,
  });
};