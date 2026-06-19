import express, { Application } from "express";
import AdminRoute from "./routes/admin.route";
import AttemptRoute from "./routes/attempt.route";
import cors from "cors";

import QuestionRoute from "./routes/question.route";
import ResponseRoute from "./routes/response.route";
import TestRoute from "./routes/test.route";

const app: Application = express();

const adminRoute =
  new AdminRoute();

const attemptRoute =
  new AttemptRoute();

app.use(cors());
app.use(express.json());

const questionRoute = new QuestionRoute();
const responseRoute = new ResponseRoute();
const testRoute = new TestRoute();

app.use("/api", questionRoute.router);
app.use("/api", responseRoute.router);
app.use("/api", testRoute.router);
app.use("/api", adminRoute.router);
app.use("/api", attemptRoute.router);

export default app;