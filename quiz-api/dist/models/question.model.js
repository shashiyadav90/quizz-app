"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const questionSchema = new mongoose_1.Schema({}, {
    strict: false,
});
const QuestionModel = (0, mongoose_1.model)("Question", questionSchema);
exports.default = QuestionModel;
