"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const question_service_1 = __importDefault(require("../services/question.service"));
class QuestionController {
    constructor() {
        this.questionService = new question_service_1.default();
        this.getQuestions = async (req, res, next) => {
            try {
                const questions = await this.questionService.getQuestions();
                res.status(200).json(questions);
            }
            catch (error) {
                next(error);
            }
        };
        this.getQuestionById = async (req, res, next) => {
            try {
                const questionId = req.params.id;
                const question = await this.questionService.getQuestionById(questionId);
                if (!question) {
                    res.status(404).json({
                        message: "Question not found",
                    });
                    return;
                }
                res.status(200).json(question);
            }
            catch (error) {
                next(error);
            }
        };
    }
}
exports.default = QuestionController;
