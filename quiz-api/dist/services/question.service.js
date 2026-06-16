"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const question_model_1 = __importDefault(require("../models/question.model"));
class QuestionService {
    async getQuestions() {
        return await question_model_1.default.find();
    }
    async getQuestionById(id) {
        return await question_model_1.default.findById(id);
    }
}
exports.default = QuestionService;
