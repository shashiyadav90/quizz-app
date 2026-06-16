import { Schema, model } from "mongoose";
import { Question } from "../interfaces/question.interface";

const questionSchema = new Schema<Question>(
  {},
  {
    strict: false,
  }
);

const QuestionModel = model<Question>(
  "Question",
  questionSchema
);

export default QuestionModel;