export interface Option {
  key: string;
  text: string;
  media?: {
    type: string;
    url: string;
    alt_text?: string;
  };
}

export interface Media {
  type: string;
  url: string;
  alt_text?: string;
  width?: number;
  height?: number;
  caption?: string;
}

export interface Question {
  _id?: string;

  id: string;
  type: string;
  category: string;
  section: string;
  topic: string;
  difficulty: string;

  marks: number;
  time_suggested_seconds: number;
  benchmarkTimeSec: number;

  question_text: string;

  media?: Media | null;

  options: Option[];

  correct_option: string;

  explanation?: string;

  tags?: string[];
}
