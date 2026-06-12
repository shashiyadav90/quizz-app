const mongoose = require("mongoose");

const responseSchema = new mongoose.Schema({
  userId: String,
  testId: String,
  questionId: String,
  selectedAnswer: String,
  isCorrect: Boolean
});

module.exports = mongoose.model("Response", responseSchema);