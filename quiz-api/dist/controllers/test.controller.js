"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const test_service_1 = __importDefault(require("../services/test.service"));
class TestController {
    constructor() {
        this.testService = new test_service_1.default();
        this.createTest = async (req, res, next) => {
            try {
                const test = await this.testService.createTest(req.body);
                res.status(201).json(test);
            }
            catch (error) {
                next(error);
            }
        };
        this.getTests = async (req, res, next) => {
            try {
                const tests = await this.testService.getTests();
                res.status(200).json(tests);
            }
            catch (error) {
                next(error);
            }
        };
        this.getTestById = async (req, res, next) => {
            try {
                const testId = req.params.id;
                const test = await this.testService.getTestById(testId);
                if (!test) {
                    res.status(404).json({
                        message: "Test not found",
                    });
                    return;
                }
                res.status(200).json(test);
            }
            catch (error) {
                next(error);
            }
        };
    }
}
exports.default = TestController;
