import { Question } from "./question.interface";

export interface Section {
  id: string;
  title: string;

  negative_marking: boolean;

  negative_marks_per_wrong?: number;

  questions: Question[];
}

export interface TestData {
  id: string;

  title: string;

  duration_minutes: number;

  total_marks: number;

  instructions: string;

  sections: Section[];
}

export interface Test {
  _id?: string;

  test: TestData;

  __v?: number;
}