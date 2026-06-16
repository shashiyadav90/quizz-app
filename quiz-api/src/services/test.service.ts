import TestModel from "../models/test.model";
import { Test } from "../interfaces/test.interface";

class TestService {
  public async createTest(
    testData: any
  ): Promise<Test> {
    return await TestModel.create(testData);
  }

  public async getTests(): Promise<Test[]> {
    return await TestModel.find();
  }

  public async getTestById(
    id: string
  ): Promise<Test | null> {
    return await TestModel.findById(id);
  }
}

export default TestService;