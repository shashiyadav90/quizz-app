import { Router } from "express";
import QuestionController from "../controllers/question.controller";

class QuestionRoute {
  public path = "/questions";
  public router = Router();
  public questionController = new QuestionController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    this.router.get(
      `${this.path}`,
      this.questionController.getQuestions
    );

    this.router.get(
      `${this.path}/:id`,
      this.questionController.getQuestionById
    );
  }
}

export default QuestionRoute;