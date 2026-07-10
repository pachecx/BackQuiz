import { QuizTheme } from "../type/types";

export const reactTheme: QuizTheme = {
  id: "react",
  title: "React",
  description: "Componentes, estado e renderizacao",
  icon: "react",
  questions: [
    {
      id: "react-1",
      question: "Qual hook guarda estado local no componente?",
      options: ["useMemo", "useState", "useRef", "useContext"],
      correctAnswer: "useState",
    },
    {
      id: "react-2",
      question: "Qual prop deve ser unica ao renderizar listas?",
      options: ["id", "name", "key", "index"],
      correctAnswer: "key",
    },
    {
      id: "react-3",
      question: "Quando useEffect sem dependencias e executado?",
      options: ["A cada render", "Apenas ao montar", "Apenas ao desmontar", "Nunca"],
      correctAnswer: "Apenas ao montar",
    },
    {
      id: "react-4",
      question: "Qual hook memoriza um valor calculado?",
      options: ["useState", "useCallback", "useMemo", "useEffect"],
      correctAnswer: "useMemo",
    },
    {
      id: "react-5",
      question: "Qual hook cria referencia mutavel sem causar re-render?",
      options: ["useRef", "useReducer", "useLayout", "useMutable"],
      correctAnswer: "useRef",
    },
    {
      id: "react-6",
      question: "Qual tecnica evita prop drilling em arvores profundas?",
      options: ["memo", "Context API", "Portals", "Fragments"],
      correctAnswer: "Context API",
    },
    {
      id: "react-7",
      question: "Qual metodo e usado para renderizar listas com transformacao?",
      options: ["forEach", "map", "filter", "reduce"],
      correctAnswer: "map",
    },
    {
      id: "react-8",
      question: "Qual nome se da ao processo de atualizar UI apos mudanca de estado?",
      options: ["Hydration", "Re-render", "Compilation", "SSR"],
      correctAnswer: "Re-render",
    },
    {
      id: "react-9",
      question: "Qual hook e recomendado para logica de estado mais complexa?",
      options: ["useReducer", "useRef", "useId", "useMemo"],
      correctAnswer: "useReducer",
    },
    {
      id: "react-10",
      question: "Qual recurso permite renderizar filhos fora da hierarquia DOM pai?",
      options: ["Suspense", "Portals", "StrictMode", "Concurrent"],
      correctAnswer: "Portals",
    },
  ],
};