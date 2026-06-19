import { Schema, model } from "mongoose";

const attemptSchema = new Schema(
  {
    testId: String,
    studentId: String,
    timeTaken: Number,
    questionsAnswered: Number,
    totalQuestions: Number,
    score: Number,
    aptitudeLevel: String,
  },
  {
    timestamps: true,
  }
);

export default model(
  "Attempt",
  attemptSchema
);