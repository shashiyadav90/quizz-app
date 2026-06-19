import { Request, Response } from "express";
import AIService from "../services/ai.service";
import QuestionModel from "../models/question.model";
import TestSettingsModel from "../models/testSettings.model";

class AdminController {
  private aiService = new AIService();

  public generateTest = async (
    req: Request,
    res: Response
  ) => {
    const { topic, difficulty } =
      req.body;

    const questions =
      await this.aiService.generateQuestions(
        topic,
        difficulty
      );

    await QuestionModel.insertMany(
      questions
    );

    res.status(201).json({
      message:
        "5 questions generated",
      questions,
    });
  };

  public setTestSettings =
    async (
      req: Request,
      res: Response
    ) => {
      const settings =
        await TestSettingsModel.create(
          req.body
        );

      res.status(201).json(
        settings
      );
    };

  public getSettings =
    async (
      req: Request,
      res: Response
    ) => {
      const settings =
        await TestSettingsModel.findOne();

      res.json(settings);
    };
}

export default AdminController;