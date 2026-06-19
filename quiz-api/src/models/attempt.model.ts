import { Schema, model } from "mongoose";
import { Attempt } from "../interfaces/attempt.interface";

const attemptSchema = new Schema<Attempt>(
  {
    testId: { type: String, required: true },
    studentId: { type: String, required: true },
    timeTaken: { type: Number, required: true },
    questionsAnswered: { type: Number, required: true },
    totalQuestions: { type: Number, required: true },
    score: { type: Number, required: true },
    aptitudeLevel: { type: String, required: true },
    scorePercent: { type: Number, required: true },
  },
  {
    timestamps: true,
  },
);

attemptSchema.index({ testId: 1, scorePercent: 1 });
attemptSchema.index({ testId: 1, studentId: 1, createdAt: 1 });

export default model<Attempt>("Attempt", attemptSchema);
