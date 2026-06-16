import express, { Application } from "express";
import cors from "cors";

import QuestionRoute from "./routes/question.route";
import ResponseRoute from "./routes/response.route";
import TestRoute from "./routes/test.route";

const app: Application = express();

app.use(cors());
app.use(express.json());

const questionRoute = new QuestionRoute();
const responseRoute = new ResponseRoute();
const testRoute = new TestRoute();

app.use("/api", questionRoute.router);
app.use("/api", responseRoute.router);
app.use("/api", testRoute.router);

export default app;