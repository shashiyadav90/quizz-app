import ResponseModel from "../models/response.model";
import TestModel from "../models/test.model";
import QuestionModel from "../models/question.model";

class ResponseService {
  public async submitResponse(
    studentId: string,
    testId: string,
    questionId: string,
    selectedAnswer: string,
    timeTakenSec: number,
  ) {
    // Check if test exists
    const test = await TestModel.findById(testId);

    if (!test) {
      throw new Error("Test not found");
    }

    // Check if question exists
    const question = await QuestionModel.findById(questionId);

    if (!question) {
      throw new Error("Question not found");
    }

    const questionExistsInTest = test.questionIds.includes(questionId);

    if (!questionExistsInTest) {
      throw new Error("Question does not belong to this test");
    }

    // Check answer
    const isCorrect = question.correct_option === selectedAnswer;

    // Save response
    const savedResponse = await ResponseModel.create({
      studentId,
      testId,
      questionId,
      selectedAnswer,
      section: question.section,
      topic: question.topic,
      difficulty: question.difficulty,
      timeTakenSec,
      isCorrect,
    });

    return {
      message: "Response submitted successfully",
      savedResponse,
      isCorrect,
      correctAnswer: question.correct_option,
    };
  }

  public async getScore(studentId: string) {
    const responses = await ResponseModel.find({ studentId });

    const totalQuestions = responses.length;

    const score = responses.filter((response) => response.isCorrect).length;

    return {
      studentId,
      totalQuestions,
      score,
    };
  }
}

export default ResponseService;
