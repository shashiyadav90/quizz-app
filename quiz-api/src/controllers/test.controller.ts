import { Request, Response, NextFunction } from "express";
import TestService from "../services/test.service";

interface TestParams {
  id: string;
}

class TestController {
  public testService = new TestService();

  public createTest = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const test = await this.testService.createTest(req.body);

      res.status(201).json(test);
    } catch (error) {
      next(error);
    }
  };

  public getTests = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const tests = await this.testService.getTests();

      res.status(200).json(tests);
    } catch (error) {
      next(error);
    }
  };

  public getTestById = async (
    req: Request<TestParams>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const testId = req.params.id;

      const test = await this.testService.getTestById(testId);

      if (!test) {
        res.status(404).json({
          message: "Test not found",
        });
        return;
      }

      res.status(200).json(test);
    } catch (error) {
      next(error);
    }
  };
}

export default TestController;