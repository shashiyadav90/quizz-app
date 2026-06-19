import { NextFunction, Request, Response } from "express";
import AttemptService from "../services/attempt.service";

class AttemptController {
  public attemptSvc = new AttemptService();

  public createAttempt = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    const { testId, studentId } = req.body;

    try {
      const response = await this.attemptSvc.createAttemptFromResponses(
        testId,
        studentId,
      );
      res.status(201).json(response);
    } catch (error) {
      next(error);
    }
  };

  public getAttempts = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const response = await this.attemptSvc.getAttempts(
        req.params.studentId as string,
      );

      res.json(response);
    } catch (error) {
      next(error);
    }
  };
}

export default AttemptController;
