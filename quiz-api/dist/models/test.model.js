"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const testSchema = new mongoose_1.Schema({}, {
    strict: false,
    timestamps: true,
});
const TestModel = (0, mongoose_1.model)("Test", testSchema);
exports.default = TestModel;
