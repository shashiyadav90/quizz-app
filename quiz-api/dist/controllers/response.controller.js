"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const response_service_1 = __importDefault(require("../services/response.service"));
class ResponseController {
    constructor() {
        this.responseService = new response_service_1.default();
        this.submitResponse = async (req, res, next) => {
            try {
                const { userId, testId, questionId, selectedAnswer, } = req.body;
                const result = await this.responseService.submitResponse(userId, testId, questionId, selectedAnswer);
                res.status(201).json(result);
            }
            catch (error) {
                next(error);
            }
        };
        this.checkScore = async (req, res, next) => {
            try {
                const result = await this.responseService.getScore(req.params.userId);
                res.status(200).json(result);
            }
            catch (error) {
                next(error);
            }
        };
    }
}
exports.default = ResponseController;
