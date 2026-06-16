"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const test_model_1 = __importDefault(require("../models/test.model"));
class TestService {
    async createTest(testData) {
        return await test_model_1.default.create(testData);
    }
    async getTests() {
        return await test_model_1.default.find();
    }
    async getTestById(id) {
        return await test_model_1.default.findById(id);
    }
}
exports.default = TestService;
