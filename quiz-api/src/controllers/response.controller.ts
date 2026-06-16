import { Request, Response, NextFunction } from "express";
import ResponseService from "../services/response.service";

interface SubmitResponseBody {
  userId: string;
  testId: string;
  questionId: string;
  selectedAnswer: string;
}

interface ScoreParams {
  userId: string;
}

class ResponseController {
  public responseService = new ResponseService();

  public submitResponse = async (
    req: Request<{}, {}, SubmitResponseBody>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const {
        userId,
        testId,
        questionId,
        selectedAnswer,
      } = req.body;

      const result = await this.responseService.submitResponse(
        userId,
        testId,
        questionId,
        selectedAnswer
      );

      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  };

  public checkScore = async (
    req: Request<ScoreParams>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const result = await this.responseService.getScore(
        req.params.userId
      );

      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };
}

export default ResponseController;