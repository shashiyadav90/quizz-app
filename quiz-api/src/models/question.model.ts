import { Schema, model } from "mongoose";
import { Question, Media, Option } from "../interfaces/question.interface";

const optionMediaSchema = new Schema(
  {
    type: String,
    url: String,
    alt_text: String,
  },
  { _id: false },
);

const optionSchema = new Schema<Option>({
  key: String,
  text: String,
  media: {
    type: optionMediaSchema,
    required: false,
  },
});

const mediaSchema = new Schema<Media>({
  type: String,
  url: String,
  alt_text: { type: String, required: false },
  width: { type: Number, required: false },
  height: { type: Number, required: false },
  caption: { type: String, required: false },
});

const questionSchema = new Schema<Question>({
  id: { type: String, required: true },
  type: { type: String, required: true },
  category: { type: String, required: true },
  section: { type: String, required: true, index: true },
  topic: { type: String, required: true, index: true },
  difficulty: { type: String, required: true, index: true },

  marks: { type: Number, required: true },
  time_suggested_seconds: { type: Number, required: true },
  benchmarkTimeSec: { type: Number, required: true },

  question_text: { type: String, required: true },

  media: mediaSchema,

  options: [optionSchema],

  correct_option: { type: String, required: true },

  explanation: { type: String, required: false },

  tags: [String],
});

const QuestionModel = model<Question>("Question", questionSchema);

export default QuestionModel;
