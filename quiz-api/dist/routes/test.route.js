"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const test_controller_1 = __importDefault(require("../controllers/test.controller"));
class TestRoute {
    constructor() {
        this.path = "/tests";
        this.router = (0, express_1.Router)();
        this.testController = new test_controller_1.default();
        this.initializeRoutes();
    }
    initializeRoutes() {
        this.router.post(`${this.path}`, this.testController.createTest);
        this.router.get(`${this.path}`, this.testController.getTests);
        this.router.get(`${this.path}/:id`, this.testController.getTestById);
    }
}
exports.default = TestRoute;
