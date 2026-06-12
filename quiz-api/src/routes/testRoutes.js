const express = require("express");

const router = express.Router();

const {
  createTest,
  getTests,
  getTestById
} = require("../controllers/testController");

router.post("/", createTest);

router.get("/", getTests);

router.get("/:id", getTestById);

module.exports = router;