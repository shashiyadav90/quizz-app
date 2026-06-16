import { Schema, model } from "mongoose";
import { Response } from "../interfaces/response.interface";

const responseSchema = new Schema<Response>(
  {
    userId: {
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

    selectedAnswer: {
      type: String,
      required: true,
    },

    isCorrect: {
      type: Boolean,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const ResponseModel = model<Response>(
  "Response",
  responseSchema
);

export default ResponseModel;