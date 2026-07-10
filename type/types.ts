export interface QuizQuestionItem {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
}

export type QuizIcon =
  | "html"
  | "css"
  | "javascript"
  | "typescript"
  | "react"
  | "interview";

export interface QuizTheme {
  id: string;
  title: string;
  description: string;
  icon: QuizIcon;
  questions: QuizQuestionItem[];
}

export interface ThemeSummary {
  id: string;
  title: string;
  description: string;
  icon: QuizIcon;
  questionCount: number;
}

export interface ThemeQuestionsResponse {
  id: string;
  title: string;
  description: string;
  icon: QuizIcon;
  questions: Array<Pick<QuizQuestionItem, "id" | "question" | "options">>;
}

export type QuizAnswerMap = Record<string, string>;

export interface SubmitQuizPayload {
  quizId?: string;
  answers?: QuizAnswerMap;
  questionIds?: string[];
}

export interface QuestionResult {
  questionId: string;
  question: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
}

export interface QuizSubmissionResult {
  quizId: string;
  quizTitle: string;
  totalQuestions: number;
  score: number;
  percentage: number;
  results: QuestionResult[];
}