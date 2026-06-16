"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const response_model_1 = __importDefault(require("../models/response.model"));
const test_model_1 = __importDefault(require("../models/test.model"));
const question_model_1 = __importDefault(require("../models/question.model"));
class ResponseService {
    async submitResponse(userId, testId, questionId, selectedAnswer) {
        // Check if test exists
        const test = await test_model_1.default.findById(testId);
        if (!test) {
            throw new Error("Test not found");
        }
        // Check if question exists
        const question = await question_model_1.default.findById(questionId);
        if (!question) {
            throw new Error("Question not found");
        }
        // Validate question belongs to test
        const questionIds = test.questionIds || [];
        const questionExistsInTest = questionIds.some((id) => id.toString() === questionId);
        if (!questionExistsInTest) {
            throw new Error("Question does not belong to this test");
        }
        // Check answer
        const isCorrect = question.correct_option === selectedAnswer;
        // Save response
        const savedResponse = await response_model_1.default.create({
            userId,
            testId,
            questionId,
            selectedAnswer,
            isCorrect,
        });
        return {
            message: "Response submitted successfully",
            savedResponse,
            isCorrect,
            correctAnswer: question.correct_option,
        };
    }
    async getScore(userId) {
        const responses = await response_model_1.default.find({ userId });
        const totalQuestions = responses.length;
        const score = responses.filter(response => response.isCorrect).length;
        return {
            userId,
            totalQuestions,
            score,
        };
    }
}
exports.default = ResponseService;
