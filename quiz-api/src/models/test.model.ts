import { Schema, model } from "mongoose";
import { Test } from "../interfaces/test.interface";

const testSchema = new Schema<Test>(
  {
    title: { type: String, required: true },

    duration_minutes: { type: Number, required: true },

    total_marks: { type: Number, required: true },

    instructions: { type: String, required: true },

    questionIds: { type: [String], required: true },

    cutoffLabel: { type: String, required: true },
    cutoffThreshold: { type: Number, required: true },
  },
  {
    timestamps: true,
  },
);

const TestModel = model<Test>("Test", testSchema);

export default TestModel;
