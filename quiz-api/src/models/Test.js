const mongoose = require("mongoose");

const testSchema = new mongoose.Schema(
  {},
  { strict: false }
);

module.exports = mongoose.model("Test", testSchema);