const mongoose = require("mongoose");

const branchSchema = new mongoose.Schema({
  branchName: String,
  location: String,
  IFSCCode: String
}, { timestamps: true });

module.exports = mongoose.model("Branch", branchSchema);