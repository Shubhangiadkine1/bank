const User = require("../models/User");
const Branch = require("../models/Branch");
const Transaction = require("../models/Transaction");

exports.getUsers = async (req, res) => {
  const users = await User.find().populate("branch");
  res.json(users);
};

exports.verifyUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  user.isVerified = true;
  await user.save();
  res.json({ message: "User verified" });
};

exports.freezeUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  user.isFrozen = !user.isFrozen;
  await user.save();
  res.json({ message: "User freeze status updated" });
};

exports.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
};

exports.createBranch = async (req, res) => {
  const branch = await Branch.create(req.body);
  res.json(branch);
};

exports.getBranches = async (req, res) => {
  const branches = await Branch.find();
  res.json(branches);
};

exports.analytics = async (req, res) => {
  const totalUsers = await User.countDocuments();
  const verifiedUsers = await User.countDocuments({ isVerified: true });
  const totalTransactions = await Transaction.countDocuments();

  res.json({
    totalUsers,
    verifiedUsers,
    totalTransactions,
  });
};