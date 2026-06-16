"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const response_controller_1 = __importDefault(require("../controllers/response.controller"));
class ResponseRoute {
    constructor() {
        this.path = "/responses";
        this.router = (0, express_1.Router)();
        this.responseController = new response_controller_1.default();
        this.initializeRoutes();
    }
    initializeRoutes() {
        this.router.post(`${this.path}/submit`, this.responseController.submitResponse);
        this.router.get(`${this.path}/score/:userId`, this.responseController.checkScore);
    }
}
exports.default = ResponseRoute;
