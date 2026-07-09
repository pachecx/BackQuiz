export interface QuizQuestionItem {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface QuizTheme {
  id: string;
  title: string;
  description: string;
  icon: "html" | "css" | "javascript" | "typescript" | "react" | "interview";
  questions: QuizQuestionItem[];
}