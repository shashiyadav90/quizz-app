import QuestionModel from "../models/question.model";
import { Question } from "../interfaces/question.interface";

class QuestionService {
  public async getQuestions(): Promise<Question[]> {
    return await QuestionModel.find();
  }

  public async getQuestionById(
    id: string
  ): Promise<Question | null> {
    return await QuestionModel.findById(id);
  }
}

export default QuestionService;