const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  phone: String,
  password: String,
  role: { type: String, default: "user" },
  aadhaarNumber: { type: String, unique: true },
  panNumber: { type: String, unique: true },
  accountNumber: { type: String, unique: true },
  accountType: {
    type: String,
    enum: ["Savings", "Current", "Fixed Deposit"],
  },
  branch: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Branch",
  },
  balance: { type: Number, default: 0 },
  isVerified: { type: Boolean, default: false },
  isFrozen: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);