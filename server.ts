import cors from "cors";
import express from "express";
import { getThemeQuestions, getThemeSummaries, submitQuiz } from "./services/quizService";
import { SubmitQuizPayload } from "./type/types";

const app = express();
const PORT = Number(process.env.PORT) || 8080;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/themes", (_req, res) => {
  res.json(getThemeSummaries());
});

app.get("/api/themes/:id/questions", (req, res) => {
  const selectedTheme = getThemeQuestions(req.params.id);

  if (!selectedTheme) {
    res.status(404).json({ message: "Tema nao encontrado" });
    return;
  }

  res.json(selectedTheme);
});

app.post("/api/quiz/submit", (req, res) => {
  const payload = req.body as SubmitQuizPayload;
  const result = submitQuiz(payload);

  if (result.status === "invalid") {
    res.status(400).json({ message: "Payload invalido" });
    return;
  }

  if (result.status === "not-found") {
    res.status(404).json({ message: "Tema nao encontrado" });
    return;
  }

  res.json(result.data);
});

app.listen(PORT, () => {
  // Log simples para facilitar debug no terminal.
  console.log(`API rodando em http://localhost:${PORT}`);
});
