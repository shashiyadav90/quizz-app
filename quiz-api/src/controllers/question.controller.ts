import { Request, Response, NextFunction } from "express";
import QuestionService from "../services/question.service";

interface QuestionParams {
  id: string;
}

class QuestionController {
  public questionService = new QuestionService();

  public getQuestions = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const questions = await this.questionService.getQuestions();

      res.status(200).json(questions);
    } catch (error) {
      next(error);
    }
  };

  public getQuestionById = async (
    req: Request<QuestionParams>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const questionId = req.params.id;

      const question =
        await this.questionService.getQuestionById(questionId);

      if (!question) {
        res.status(404).json({
          message: "Question not found",
        });
        return;
      }

      res.status(200).json(question);
    } catch (error) {
      next(error);
    }
  };
}

export default QuestionController;