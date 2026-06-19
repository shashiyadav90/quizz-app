import { Schema, model } from "mongoose";
import { Response } from "../interfaces/response.interface";

const responseSchema = new Schema<Response>(
  {
    studentId: {
      type: String,
      required: true,
    },

    testId: {
      type: String,
      required: true,
    },

    questionId: {
      type: String,
      required: true,
    },
    section: {
      type: String,
      required: true,
    },
    topic: {
      type: String,
      required: true,
    },
    difficulty: {
      type: String,
      required: true,
    },

    selectedAnswer: {
      type: String,
      required: true,
    },
    timeTakenSec: {
      type: Number,
      required: true,
    },

    isCorrect: {
      type: Boolean,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

responseSchema.index({ testId: 1, studentId: 1 });
responseSchema.index({ testId: 1, questionId: 1 });

const ResponseModel = model<Response>("Response", responseSchema);

export default ResponseModel;
