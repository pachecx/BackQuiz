import { cssTheme } from "../data/Css";
import { htmlTheme } from "../data/Html";
import { interviewTheme } from "../data/Entri";
import { jsTheme } from "../data/Js";
import { reactTheme } from "../data/React";
import { typescriptTheme } from "../data/Ts";
import {
  QuizQuestionItem,
  QuizSubmissionResult,
  QuizTheme,
  SubmitQuizPayload,
  ThemeQuestionsResponse,
  ThemeSummary,
} from "../type/types";

const quizData: QuizTheme[] = [
  htmlTheme,
  cssTheme,
  jsTheme,
  typescriptTheme,
  reactTheme,
  interviewTheme,
];

type SubmitQuizResponse =
  | { status: "invalid" }
  | { status: "not-found" }
  | { status: "success"; data: QuizSubmissionResult };

function findThemeById(themeId: string): QuizTheme | undefined {
  return quizData.find((theme) => theme.id === themeId);
}

function getSelectedQuestions(
  theme: QuizTheme,
  questionIds?: string[],
): QuizQuestionItem[] {
  if (!questionIds || questionIds.length === 0) {
    return theme.questions;
  }

  return questionIds
    .map((questionId) =>
      theme.questions.find((question) => question.id === questionId),
    )
    .filter((question): question is QuizQuestionItem => question !== undefined);
}

export function getThemeSummaries(): ThemeSummary[] {
  return quizData.map((theme) => ({
    id: theme.id,
    title: theme.title,
    description: theme.description,
    icon: theme.icon,
    questionCount: theme.questions.length,
  }));
}

export function getThemeQuestions(
  themeId: string,
): ThemeQuestionsResponse | undefined {
  const theme = findThemeById(themeId);

  if (!theme) {
    return undefined;
  }

  return {
    id: theme.id,
    title: theme.title,
    description: theme.description,
    icon: theme.icon,
    questions: theme.questions.map(({ id, question, options }) => ({
      id,
      question,
      options,
    })),
  };
}

export function submitQuiz(payload: SubmitQuizPayload): SubmitQuizResponse {
  const { quizId, answers, questionIds } = payload;

  if (!quizId || !answers || typeof answers !== "object") {
    return { status: "invalid" };
  }

  const theme = findThemeById(quizId);

  if (!theme) {
    return { status: "not-found" };
  }

  const selectedQuestions = getSelectedQuestions(theme, questionIds);
  const results = selectedQuestions.map((question) => {
    const userAnswer = answers[question.id] || "Nao respondida";
    const isCorrect = userAnswer === question.correctAnswer;

    return {
      questionId: question.id,
      question: question.question,
      userAnswer,
      correctAnswer: question.correctAnswer,
      isCorrect,
    };
  });

  const score = results.filter((result) => result.isCorrect).length;
  const totalQuestions = selectedQuestions.length;
  return {
    status: "success",
    data: {
      quizId: theme.id,
      quizTitle: theme.title,
      totalQuestions,
      score,
      percentage:
        totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0,
      results,
    },
  };
}
