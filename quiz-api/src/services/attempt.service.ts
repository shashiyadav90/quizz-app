import { HttpException } from "../exceptions/HttpException";
import { Attempt } from "../interfaces/attempt.interface";
import attemptModel from "../models/attempt.model";
import ResponseModel from "../models/response.model";
import TestModel from "../models/test.model";

class AttemptService {
  public async createAttemptFromResponses(
    testId: string,
    studentId: string,
  ): Promise<Attempt> {
    const responses = await ResponseModel.find({
      studentId: studentId,
      testId: testId,
    }).lean();

    const test = await TestModel.findById(testId).lean();
    if (!test) {
      throw new HttpException(404, "Test not found");
    }

    const questionsAnswered = responses.length;

    console.log("TEST DATA:", JSON.stringify(test, null, 2));
    const questionIds = test.questionIds || [];
    const totalQuestions = questionIds.length;
    if (totalQuestions === 0) {
      throw new HttpException(400, "Test has no questions");
    }
    const score = responses.filter((r) => r.isCorrect).length;
    const timeTaken = responses.reduce((sum, r) => sum + r.timeTakenSec, 0);
    const scorePercent = Math.round((score / totalQuestions) * 100);
    const aptitudeLevel = this.calculateLevel(scorePercent);

    const attempt = await attemptModel.create({
      testId,
      studentId,
      timeTaken,
      questionsAnswered,
      totalQuestions,
      score,
      scorePercent,
      aptitudeLevel,
    });

    return attempt;
  }

  public async getAttempts(studentId: string): Promise<Attempt[]> {
    return attemptModel.find({ studentId });
  }

  private calculateLevel(scorePercent: number) {
    let level = "Needs Improvement";
    if (scorePercent >= 90) level = "Expert";
    else if (scorePercent >= 75) level = "Advanced";
    else if (scorePercent >= 60) level = "Intermediate";
    else if (scorePercent >= 40) level = "Beginner";

    return level;
  }
}

export default AttemptService;
