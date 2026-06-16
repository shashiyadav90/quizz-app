import ResponseModel from "../models/response.model";
import TestModel from "../models/test.model";
import QuestionModel from "../models/question.model";

class ResponseService {

  public async submitResponse(
    userId: string,
    testId: string,
    questionId: string,
    selectedAnswer: string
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

    // Validate question belongs to test
    const questionIds = (test as any).questionIds || [];

    const questionExistsInTest = questionIds.some(
      (id: any) => id.toString() === questionId
    );

    if (!questionExistsInTest) {
      throw new Error(
        "Question does not belong to this test"
      );
    }

    // Check answer
    const isCorrect =
      question.correct_option === selectedAnswer;

    // Save response
    const savedResponse =
      await ResponseModel.create({
        userId,
        testId,
        questionId,
        selectedAnswer,
        isCorrect,
      });

    return {
      message: "Response submitted successfully",
      savedResponse,
      isCorrect,
      correctAnswer:
        question.correct_option,
    };
  }

  public async getScore(userId: string) {

    const responses =
      await ResponseModel.find({ userId });

    const totalQuestions =
      responses.length;

    const score =
      responses.filter(
        response => response.isCorrect
      ).length;

    return {
      userId,
      totalQuestions,
      score,
    };
  }
}

export default ResponseService;