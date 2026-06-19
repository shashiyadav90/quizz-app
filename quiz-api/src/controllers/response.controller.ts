import { Request, Response, NextFunction } from "express";
import ResponseService from "../services/response.service";

interface SubmitResponseBody {
  studentId: string;
  testId: string;
  questionId: string;
  selectedAnswer: string;
  timeTakenSec: number;
}

interface ScoreParams {
  studentId: string;
}

class ResponseController {
  public responseService = new ResponseService();

  public submitResponse = async (
    req: Request<{}, {}, SubmitResponseBody>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { studentId, testId, questionId, selectedAnswer, timeTakenSec } =
        req.body;

      const result = await this.responseService.submitResponse(
        studentId,
        testId,
        questionId,
        selectedAnswer,
        timeTakenSec,
      );

      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  };

  public checkScore = async (
    req: Request<ScoreParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const result = await this.responseService.getScore(req.params.studentId);

      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };
}

export default ResponseController;
