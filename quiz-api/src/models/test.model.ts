import { Schema, model } from "mongoose";
import { Test } from "../interfaces/test.interface";

const testSchema = new Schema<Test>(
  {},
  {
    strict: false,
    timestamps: true,
  }
);

const TestModel = model<Test>(
  "Test",
  testSchema
);

export default TestModel;