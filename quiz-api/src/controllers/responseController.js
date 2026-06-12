const Response = require("../models/Response");
const Test = require("../models/Test");

const submitResponse = async (req, res) => {
  try {
    const {
      userId,
      testId,
      questionId,
      selectedAnswer
    } = req.body;

    if (!userId || !testId || !questionId || !selectedAnswer) {
      return res.status(400).json({
        message: "userId, testId, questionId and selectedAnswer are required"
      });
    }

    // Find all tests with the given testId
    const tests = await Test.find({
      "test.id": testId
    });

    // Find the one that actually contains sections
    const test = tests.find(
      t =>
        t.test &&
        Array.isArray(t.test.sections)
    );

    if (!test) {
      return res.status(404).json({
        message: "No valid test with sections found"
      });
    }

    let foundQuestion = null;

    // Search question inside all sections
    for (const section of test.test.sections) {

      if (!Array.isArray(section.questions)) {
        continue;
      }

      const question = section.questions.find(
        q => q.id === questionId
      );

      if (question) {
        foundQuestion = question;
        break;
      }
    }

    if (!foundQuestion) {
      return res.status(404).json({
        message: "Question not found"
      });
    }

    const isCorrect =
      foundQuestion.correct_option === selectedAnswer;

    const savedResponse = await Response.create({
      userId,
      testId,
      questionId,
      selectedAnswer,
      isCorrect
    });

    res.status(201).json({
      success: true,
      questionId,
      selectedAnswer,
      correctAnswer: foundQuestion.correct_option,
      isCorrect,
      response: savedResponse
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: error.message
    });
  }
};

const checkScore = async (req, res) => {
  try {

    const responses = await Response.find({
      userId: req.params.userId
    });

    const totalQuestions = responses.length;

    const score = responses.filter(
      r => r.isCorrect
    ).length;

    res.status(200).json({
      userId: req.params.userId,
      totalQuestions,
      score
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  submitResponse,
  checkScore
};