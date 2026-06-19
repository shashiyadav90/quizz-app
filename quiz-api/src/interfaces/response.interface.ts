export interface Response {
  _id?: string;

  studentId: string;

  testId: string;

  questionId: string;

  section: string;

  topic: string;

  difficulty: string;

  selectedAnswer: string;

  timeTakenSec: number;

  isCorrect: boolean;

  createdAt?: Date;

  updatedAt?: Date;
}
