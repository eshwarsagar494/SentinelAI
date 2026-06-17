const mongoose = require("mongoose");

const ThreatSchema = new mongoose.Schema({
  ipAddress: String,
  threatType: String,
  severity: String,
  status: String,
});

module.exports = mongoose.model("Threat", ThreatSchema);