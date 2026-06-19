export interface Test {
  _id?: string;
  title: string;

  duration_minutes: number;

  total_marks: number;

  instructions: string;

  questionIds: string[];

  cutoffLabel: string;
  cutoffThreshold: number;
}
