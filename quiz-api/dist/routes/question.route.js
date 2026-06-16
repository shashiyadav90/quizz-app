"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const question_controller_1 = __importDefault(require("../controllers/question.controller"));
class QuestionRoute {
    constructor() {
        this.path = "/questions";
        this.router = (0, express_1.Router)();
        this.questionController = new question_controller_1.default();
        this.initializeRoutes();
    }
    initializeRoutes() {
        this.router.get(`${this.path}`, this.questionController.getQuestions);
        this.router.get(`${this.path}/:id`, this.questionController.getQuestionById);
    }
}
exports.default = QuestionRoute;
