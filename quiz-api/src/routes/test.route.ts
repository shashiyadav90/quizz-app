import { Router } from "express";
import TestController from "../controllers/test.controller";

class TestRoute {
  public path = "/tests";
  public router = Router();
  public testController = new TestController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    this.router.post(
      `${this.path}`,
      this.testController.createTest
    );

    this.router.get(
      `${this.path}`,
      this.testController.getTests
    );

    this.router.get(
      `${this.path}/:id`,
      this.testController.getTestById
    );
  }
}

export default TestRoute;