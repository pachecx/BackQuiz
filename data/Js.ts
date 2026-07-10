import { QuizTheme } from "../type/types";

export const jsTheme: QuizTheme = {
  id: "javascript",
  title: "JavaScript",
  description: "Logica, assincronia e estruturas",
  icon: "javascript",
  questions: [
    {
      id: "js-1",
      question: "Qual metodo transforma um array em outro array?",
      options: ["forEach", "map", "find", "some"],
      correctAnswer: "map",
    },
    {
      id: "js-2",
      question: "Qual palavra-chave pausa uma funcao async?",
      options: ["wait", "pause", "await", "yield"],
      correctAnswer: "await",
    },
    {
      id: "js-3",
      question: "Qual estrutura e melhor para pares chave-valor com chave string?",
      options: ["Array", "Map", "Object", "Set"],
      correctAnswer: "Object",
    },
    {
      id: "js-4",
      question: "Qual metodo converte objeto JSON em objeto JavaScript?",
      options: ["JSON.toObject", "JSON.parse", "JSON.stringify", "Object.fromJSON"],
      correctAnswer: "JSON.parse",
    },
    {
      id: "js-5",
      question: "Qual operador compara valor e tipo ao mesmo tempo?",
      options: ["==", "=", "===", "!="],
      correctAnswer: "===",
    },
    {
      id: "js-6",
      question: "Qual metodo adiciona item no fim do array?",
      options: ["shift", "unshift", "push", "concatOne"],
      correctAnswer: "push",
    },
    {
      id: "js-7",
      question: "Qual estrutura trata excecoes em JavaScript?",
      options: ["if/catch", "try/catch", "guard/error", "throw/catch/final"],
      correctAnswer: "try/catch",
    },
    {
      id: "js-8",
      question: "Qual metodo interrompe iteracao ao encontrar o primeiro elemento valido?",
      options: ["map", "filter", "find", "reduce"],
      correctAnswer: "find",
    },
    {
      id: "js-9",
      question: "Qual objeto da Web API permite requisicoes HTTP modernas?",
      options: ["XMLHttp", "request", "fetch", "httpClient"],
      correctAnswer: "fetch",
    },
    {
      id: "js-10",
      question: "Qual metodo transforma array em string com separador?",
      options: ["split", "join", "concat", "toText"],
      correctAnswer: "join",
    },
  ],
};