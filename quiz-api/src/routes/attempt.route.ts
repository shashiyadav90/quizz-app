import { Router } from "express";
import AttemptController from "../controllers/attempt.controller";

class AttemptRoute {
  public router = Router();

  private controller =
    new AttemptController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {

    this.router.post(
      "/student/attempt",
      this.controller.createAttempt
    );

    this.router.get(
      "/student/attempt/:studentId",
      this.controller.getAttempts
    );
  }
}

export default AttemptRoute;