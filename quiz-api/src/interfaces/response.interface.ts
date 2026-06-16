export interface Response {
  _id?: string;

  userId: string;

  testId: string;

  questionId: string;

  selectedAnswer: string;

  isCorrect: boolean;

  createdAt?: Date;

  updatedAt?: Date;
}