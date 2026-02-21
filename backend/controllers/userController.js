const User = require("../models/User");
const Transaction = require("../models/Transaction");
const MoneyRequest = require("../models/MoneyRequest");

exports.getMe = async (req, res) => {
  res.json(req.user);
};

exports.deposit = async (req, res) => {
  if (!req.user.isVerified || req.user.isFrozen)
    return res.status(403).json({ message: "Account not active" });

  const { amount } = req.body;

  req.user.balance += amount;
  await req.user.save();

  await Transaction.create({
    receiver: req.user._id,
    amount,
    type: "Deposit",
  });

  res.json({ message: "Deposit successful" });
};

exports.withdraw = async (req, res) => {
  if (!req.user.isVerified || req.user.isFrozen)
    return res.status(403).json({ message: "Account not active" });

  const { amount } = req.body;

  if (req.user.balance < amount)
    return res.status(400).json({ message: "Insufficient balance" });

  req.user.balance -= amount;
  await req.user.save();

  await Transaction.create({
    sender: req.user._id,
    amount,
    type: "Withdraw",
  });

  res.json({ message: "Withdraw successful" });
};

exports.transfer = async (req, res) => {
  const { accountNumber, amount } = req.body;

  const receiver = await User.findOne({ accountNumber });
  if (!receiver) return res.status(404).json({ message: "Receiver not found" });

  if (req.user.balance < amount)
    return res.status(400).json({ message: "Insufficient balance" });

  req.user.balance -= amount;
  receiver.balance += amount;

  await req.user.save();
  await receiver.save();

  await Transaction.create({
    sender: req.user._id,
    receiver: receiver._id,
    amount,
    type: "Transfer",
  });

  res.json({ message: "Transfer successful" });
};

exports.transactions = async (req, res) => {
  const txns = await Transaction.find({
    $or: [{ sender: req.user._id }, { receiver: req.user._id }],
  }).sort({ createdAt: -1 });

  res.json(txns);
};

exports.requestMoney = async (req, res) => {
  const { accountNumber, amount } = req.body;

  const toUser = await User.findOne({ accountNumber });
  if (!toUser) return res.status(404).json({ message: "User not found" });

  await MoneyRequest.create({
    fromUser: req.user._id,
    toUser: toUser._id,
    amount,
  });

  res.json({ message: "Money request sent" });
};

exports.respondRequest = async (req, res) => {
  const { requestId, action } = req.body;

  const request = await MoneyRequest.findById(requestId).populate("fromUser");
  if (!request) return res.status(404).json({ message: "Request not found" });

  if (action === "Approved") {
    if (req.user.balance < request.amount)
      return res.status(400).json({ message: "Insufficient balance" });

    req.user.balance -= request.amount;
    request.fromUser.balance += request.amount;

    await req.user.save();
    await request.fromUser.save();

    request.status = "Approved";
  } else {
    request.status = "Rejected";
  }

  await request.save();
  res.json({ message: "Request updated" });
};