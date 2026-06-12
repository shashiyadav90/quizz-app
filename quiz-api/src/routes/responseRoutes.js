const express = require("express");

const router = express.Router();

const {
  submitResponse,
  checkScore
} = require("../controllers/responseController");

router.post("/submit", submitResponse);

router.get("/score/:userId", checkScore);

module.exports = router;