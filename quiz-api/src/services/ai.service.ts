import { GoogleGenerativeAI } from "@google/generative-ai";

class AIService {
  public async generateQuestions(
    topic: string,
    difficulty: string
  ) {
    console.log(
      "Gemini Key:",
      process.env.GEMINI_API_KEY
    );

    const genAI = new GoogleGenerativeAI(
      process.env.GEMINI_API_KEY || ""
    );

    const model =
      genAI.getGenerativeModel({
        model: "gemini-2.0-flash",
      });

    const prompt = `
Generate exactly 5 multiple choice questions.

Topic: ${topic}
Difficulty: ${difficulty}

Return ONLY valid JSON in this format:

[
  {
    "id":"q1",
    "type":"multiple_choice",
    "category":"${topic}",
    "difficulty":"${difficulty}",
    "marks":1,
    "time_suggested_seconds":30,
    "question_text":"Question here",
    "media":null,
    "options":[
      {"key":"A","text":"Option A"},
      {"key":"B","text":"Option B"},
      {"key":"C","text":"Option C"},
      {"key":"D","text":"Option D"}
    ],
    "correct_option":"A",
    "explanation":"Explanation here",
    "tags":["${topic.toLowerCase()}"]
  }
]

Return only JSON. No markdown. No explanation.
`;

    const result =
      await model.generateContent(
        prompt
      );

    const text =
      result.response
        .text()
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    try {
      return JSON.parse(text);
    } catch (error) {
      console.error(
        "Invalid Gemini Response:",
        text
      );
      throw new Error(
        "Gemini returned invalid JSON"
      );
    }
  }
}

export default AIService;