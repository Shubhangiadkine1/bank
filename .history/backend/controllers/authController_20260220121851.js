const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generateAccountNumber = () => {
  return "NB" + Math.floor(1000000000 + Math.random() * 9000000000);
};

exports.register = async (req, res, next) => {
  const { name, email, password, aadhaarNumber, panNumber, accountType } = req.body;

  const aadhaarRegex = /^[0-9]{12}$/;
  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

  if (!aadhaarRegex.test(aadhaarNumber))
    return res.status(400).json({ message: "Invalid Aadhaar" });

  if (!panRegex.test(panNumber))
    return res.status(400).json({ message: "Invalid PAN" });

  const hashed = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashed,
    aadhaarNumber,
    panNumber,
    accountType,
    accountNumber: generateAccountNumber(),
  });

  res.status(201).json({
    message: "Registered. Awaiting KYC Approval",
  });
};