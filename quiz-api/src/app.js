const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use(
  "/api/questions",
  require("./routes/questionRoutes")
);

app.use(
  "/api/responses",
  require("./routes/responseRoutes")
);

app.use(
  "/api/tests",
  require("./routes/testRoutes")
);

module.exports = app;