const Test = require("../models/Test");

const createTest = async (req, res) => {
  try {
    const test = await Test.create(req.body);

    res.status(201).json(test);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getTests = async (req, res) => {
  const tests = await Test.find();

  res.json(tests);
};

const getTestById = async (req, res) => {
  try {
    const test = await Test.findById(req.params.id);

    if (!test) {
      return res.status(404).json({
        message: "Test not found"
      });
    }

    res.json(test);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createTest,
  getTests,
  getTestById
};