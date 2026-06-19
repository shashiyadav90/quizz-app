import { Schema, model } from "mongoose";

const schema = new Schema({
  time: Number,

  numberOfQuestions: Number,

  difficultyRatio: {
    easy: Number,
    medium: Number,
    hard: Number,
  },
});

export default model(
  "TestSettings",
  schema
);