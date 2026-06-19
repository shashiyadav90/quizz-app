export interface Attempt {
  _id?: string;
  testId: string;
  studentId: string;
  timeTaken: number;
  questionsAnswered: number;
  totalQuestions: number;
  score: number;
  scorePercent: number;
  aptitudeLevel: string;
  createdAt?: Date;
  updatedAt?: Date;
}
