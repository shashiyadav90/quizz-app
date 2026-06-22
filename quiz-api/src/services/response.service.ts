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
    console.log("========== DEBUG ==========");
    console.log("Incoming Test ID:", testId);
    console.log("Incoming Question ID:", questionId);

    const allTests = await TestModel.find();
    console.log("ALL TESTS:", JSON.stringify(allTests, null, 2));

    const test = await TestModel.findOne({_id: testId,});
    console.log("FOUND TEST:", test);

    if (!test) {
      throw new Error("Test not found");
    }

    const question = await QuestionModel.findOne({_id: questionId,});
    console.log("FOUND QUESTION:", question);

    if (!question) {
      throw new Error("Question not found");
    }

    const questionExistsInTest = test.questionIds.includes(questionId);

    console.log("Question Exists:", questionExistsInTest);

    if (!questionExistsInTest) {
      throw new Error("Question does not belong to this test");
    }

    const isCorrect = question.correct_option === selectedAnswer;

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

    return {
      studentId,
      totalQuestions: responses.length,
      score: responses.filter((r) => r.isCorrect).length,
    };
  }
}

export default ResponseService;