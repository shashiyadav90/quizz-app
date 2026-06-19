import { Router } from "express";
import AdminController from "../controllers/admin.controller";

class AdminRoute {
  public router = Router();

  private controller =
    new AdminController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.post(
      "/admin/generateTest",
      this.controller.generateTest
    );

    this.router.post(
      "/admin/setTestSettings",
      this.controller.setTestSettings
    );

    this.router.get(
      "/admin/testSettings",
      this.controller.getSettings
    );
  }
}

export default AdminRoute;