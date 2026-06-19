import { Router } from "express";
import ResponseController from "../controllers/response.controller";

class ResponseRoute {
  public path = "/responses";
  public router = Router();
  public responseController = new ResponseController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    this.router.post(
      `${this.path}/submit`,
      this.responseController.submitResponse,
    );

    this.router.get(
      `${this.path}/score/:studentId`,
      this.responseController.checkScore,
    );
  }
}

export default ResponseRoute;
