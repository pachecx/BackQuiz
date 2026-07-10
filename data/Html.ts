import { QuizTheme } from "../type/types";

export const htmlTheme: QuizTheme = {
  id: "html",
  title: "HTML",
  description: "Semantica e estrutura da pagina",
  icon: "html",
  questions: [
    {
      id: "html-1",
      question: "Qual elemento semantico representa a navegacao principal da pagina?",
      options: ["<menu>", "<navigation>", "<nav>", "<header>"],
      correctAnswer: "<nav>",
    },
    {
      id: "html-2",
      question: "Qual atributo melhora acessibilidade em imagens informativas?",
      options: ["title", "alt", "name", "aria-label"],
      correctAnswer: "alt",
    },
    {
      id: "html-3",
      question: "Qual tag representa o conteudo principal unico da pagina?",
      options: ["<section>", "<main>", "<article>", "<aside>"],
      correctAnswer: "<main>",
    },
    {
      id: "html-4",
      question: "Qual atributo em formularios vincula um label a um input?",
      options: ["for", "name", "id", "target"],
      correctAnswer: "for",
    },
    {
      id: "html-5",
      question: "Qual elemento e usado para incluir JavaScript externo?",
      options: ["<js>", "<script>", "<javascript>", "<code>"],
      correctAnswer: "<script>",
    },
    {
      id: "html-6",
      question: "Qual tag define uma lista nao ordenada?",
      options: ["<ol>", "<list>", "<ul>", "<li>"],
      correctAnswer: "<ul>",
    },
    {
      id: "html-7",
      question: "Qual atributo abre um link em nova aba?",
      options: ["new", "target='_blank'", "open='new'", "rel='new'"],
      correctAnswer: "target='_blank'",
    },
    {
      id: "html-8",
      question: "Qual elemento representa um item de lista?",
      options: ["<ul>", "<li>", "<item>", "<list>"],
      correctAnswer: "<li>",
    },
    {
      id: "html-9",
      question: "Qual tag semantica representa conteudo lateral complementar?",
      options: ["<aside>", "<extra>", "<sidebar>", "<section>"],
      correctAnswer: "<aside>",
    },
    {
      id: "html-10",
      question: "Qual declaracao deve aparecer no inicio de um documento HTML5?",
      options: ["<!DOCTYPE html>", "<html5>", "<!HTML>", "<doctype html5>"],
      correctAnswer: "<!DOCTYPE html>",
    },
  ],
};