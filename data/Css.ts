 import { QuizTheme } from "../type/types";

export const cssTheme: QuizTheme =  
 
 {
    id: "css",
    title: "CSS",
    description: "Layout, responsividade e especificidade",
    icon: "css",
    questions: [
      {
        id: "css-1",
        question: "Qual unidade e recomendada para fonte responsiva baseada no root?",
        options: ["px", "em", "rem", "%"],
        correctAnswer: "rem",
      },
      {
        id: "css-2",
        question: "Qual propriedade cria um container flexivel?",
        options: ["display: block", "display: grid", "display: flex", "position: flex"],
        correctAnswer: "display: flex",
      },
      {
        id: "css-3",
        question: "Qual media query mira telas com largura ate 768px?",
        options: [
          "@media (width >= 768px)",
          "@media (max-width: 768px)",
          "@media screen and (height: 768px)",
          "@media (device: mobile)",
        ],
        correctAnswer: "@media (max-width: 768px)",
      },
      {
        id: "css-4",
        question: "Qual propriedade controla o espacamento interno de um elemento?",
        options: ["margin", "padding", "gap", "spacing"],
        correctAnswer: "padding",
      },
      {
        id: "css-5",
        question: "Qual seletor aplica estilo para classe chamada card?",
        options: ["#card", "card", ".card", "*card"],
        correctAnswer: ".card",
      },
      {
        id: "css-6",
        question: "Qual propriedade define cantos arredondados?",
        options: ["corner-radius", "border-round", "border-radius", "radius"],
        correctAnswer: "border-radius",
      },
      {
        id: "css-7",
        question: "No Flexbox, qual propriedade alinha itens no eixo principal?",
        options: ["align-items", "justify-content", "align-content", "place-items"],
        correctAnswer: "justify-content",
      },
      {
        id: "css-8",
        question: "Qual valor de position remove o elemento do fluxo normal?",
        options: ["relative", "static", "absolute", "inherit"],
        correctAnswer: "absolute",
      },
      {
        id: "css-9",
        question: "Qual propriedade altera a cor de fundo?",
        options: ["background-color", "color", "fill", "bg-color"],
        correctAnswer: "background-color",
      },
      {
        id: "css-10",
        question: "Qual funcao cria layout em colunas e linhas de forma bidimensional?",
        options: ["Flexbox", "Grid", "Float", "Inline-block"],
        correctAnswer: "Grid",
      },
    ],
    };