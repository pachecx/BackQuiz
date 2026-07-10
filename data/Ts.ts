import { QuizTheme } from "../type/types";

export const typescriptTheme: QuizTheme = {
  id: "typescript",
  title: "TypeScript",
  description: "Tipagem estatica para apps robustos",
  icon: "typescript",
  questions: [
    {
      id: "ts-1",
      question: "Qual recurso evita passar tipos como any em funcoes?",
      options: ["Decorators", "Generics", "Namespaces", "Mixins"],
      correctAnswer: "Generics",
    },
    {
      id: "ts-2",
      question: "Qual utilitario torna todas as propriedades opcionais?",
      options: ["Required<T>", "Readonly<T>", "Partial<T>", "Pick<T>"],
      correctAnswer: "Partial<T>",
    },
    {
      id: "ts-3",
      question: "Qual palavra define um tipo uniao?",
      options: ["&", "=>", "|", "?"],
      correctAnswer: "|",
    },
    {
      id: "ts-4",
      question: "Qual keyword define um tipo customizado nomeado?",
      options: ["interface", "type", "class", "enum"],
      correctAnswer: "type",
    },
    {
      id: "ts-5",
      question: "Qual utilitario seleciona apenas algumas propriedades de um tipo?",
      options: ["Omit<T>", "Record<K, T>", "Pick<T, K>", "Extract<T, U>"],
      correctAnswer: "Pick<T, K>",
    },
    {
      id: "ts-6",
      question: "Qual utilitario remove propriedades de um tipo?",
      options: ["Exclude<T>", "Omit<T, K>", "Drop<T>", "Remove<T>"],
      correctAnswer: "Omit<T, K>",
    },
    {
      id: "ts-7",
      question: "Qual keyword define membros de somente leitura em classes?",
      options: ["const", "readonly", "immutable", "final"],
      correctAnswer: "readonly",
    },
    {
      id: "ts-8",
      question: "Qual opcao de compilador melhora seguranca para nulos e indefinidos?",
      options: ["strictNullChecks", "noAny", "safeMode", "nullGuard"],
      correctAnswer: "strictNullChecks",
    },
    {
      id: "ts-9",
      question: "Qual tipo representa uma funcao que nunca retorna?",
      options: ["void", "undefined", "never", "null"],
      correctAnswer: "never",
    },
    {
      id: "ts-10",
      question:
        "Qual keyword garante checagem de tipo em tempo de compilacao para classes e interfaces?",
      options: ["extends", "satisfies", "implements", "instanceof"],
      correctAnswer: "implements",
    },
  ],
};