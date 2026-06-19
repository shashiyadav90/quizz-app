import { Request, Response } from "express";
import AttemptModel from "../models/attempt.model";

class AttemptController {

  private calculateLevel(
    score: number,
    total: number,
    timeTaken: number
  ) {

    const percent =
      (score / total) * 100;

    let level =
      "Needs Improvement";

    if (percent >= 90)
      level = "Expert";

    else if (percent >= 75)
      level = "Advanced";

    else if (percent >= 60)
      level =
        "Intermediate";

    else if (percent >= 40)
      level = "Beginner";

    return level;
  }

  public createAttempt =
    async (
      req: Request,
      res: Response
    ) => {

      const {
        testId,
        studentId,
        timeTaken,
        questionsAnswered,
        totalQuestions,
        score,
      } = req.body;

      const aptitudeLevel =
        this.calculateLevel(
          score,
          totalQuestions,
          timeTaken
        );

      const attempt =
        await AttemptModel.create({
          testId,
          studentId,
          timeTaken,
          questionsAnswered,
          totalQuestions,
          score,
          aptitudeLevel,
        });

      res.status(201).json(
        attempt
      );
    };

  public getAttempts =
    async (
      req: Request,
      res: Response
    ) => {

      const attempts =
        await AttemptModel.find({
          studentId:
            req.params.studentId,
        });

      res.json(attempts);
    };
}

export default AttemptController;