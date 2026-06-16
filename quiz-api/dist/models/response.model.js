"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const responseSchema = new mongoose_1.Schema({
    userId: {
        type: String,
        required: true,
    },
    testId: {
        type: String,
        required: true,
    },
    questionId: {
        type: String,
        required: true,
    },
    selectedAnswer: {
        type: String,
        required: true,
    },
    isCorrect: {
        type: Boolean,
        required: true,
    },
}, {
    timestamps: true,
});
const ResponseModel = (0, mongoose_1.model)("Response", responseSchema);
exports.default = ResponseModel;
