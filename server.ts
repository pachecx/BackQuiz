import cors from "cors";
import express from "express";
import quizData from "../src/mock/Quiz";

const app = express();
const PORT = Number(process.env.PORT) || 8080;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/themes", (_req, res) => {
  const themes = quizData.map((theme) => ({
    id: theme.id,
    title: theme.title,
    description: theme.description,
    icon: theme.icon,
    questionCount: theme.questions.length,
  }));

  res.json(themes);
});

app.get("/api/themes/:id/questions", (req, res) => {
  const selectedTheme = quizData.find((theme) => theme.id === req.params.id);

  if (!selectedTheme) {
    res.status(404).json({ message: "Tema nao encontrado" });
    return;
  }

  res.json({
    id: selectedTheme.id,
    title: selectedTheme.title,
    description: selectedTheme.description,
    icon: selectedTheme.icon,
    questions: selectedTheme.questions.map((question) => ({
      id: question.id,
      question: question.question,
      options: question.options,
    })),
  });
});

app.post("/api/quiz/submit", (req, res) => {
  const { quizId, answers, questionIds } = req.body as {
    quizId?: string;
    answers?: Record<string, string>;
    questionIds?: string[];
  };

  if (!quizId || !answers || typeof answers !== "object") {
    res.status(400).json({ message: "Payload invalido" });
    return;
  }

  const selectedTheme = quizData.find((theme) => theme.id === quizId);

  if (!selectedTheme) {
    res.status(404).json({ message: "Tema nao encontrado" });
    return;
  }

  const selectedQuestions = (questionIds && questionIds.length > 0
    ? questionIds
        .map((questionId) =>
          selectedTheme.questions.find((question) => question.id === questionId),
        )
        .filter((question) => question !== undefined)
    : selectedTheme.questions) as typeof selectedTheme.questions;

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
  const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

  res.json({
    quizId: selectedTheme.id,
    quizTitle: selectedTheme.title,
    totalQuestions,
    score,
    percentage,
    results,
  });
});

app.listen(PORT, () => {
  // Log simples para facilitar debug no terminal.
  console.log(`API rodando em http://localhost:${PORT}`);
});
