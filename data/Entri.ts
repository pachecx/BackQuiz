import { QuizTheme } from "../type/types";

export const interviewTheme: QuizTheme = {
  id: "interview",
  title: "Entrevistas",
  description: "Perguntas comuns em entrevistas frontend",
  icon: "interview",
  questions: [
    {
      id: "interview-1",
      question: "Como voce explicaria a diferenca entre var, let e const?",
      options: [
        "Nao ha diferenca pratica",
        "Escopo e mutabilidade diferentes",
        "Apenas nome diferente",
        "const e mais rapido sempre",
      ],
      correctAnswer: "Escopo e mutabilidade diferentes",
    },
    {
      id: "interview-2",
      question: "Quando voce usaria React Context em vez de props?",
      options: [
        "Sempre",
        "Nunca",
        "Quando muitos niveis precisam do mesmo dado",
        "Apenas para estilos",
      ],
      correctAnswer: "Quando muitos niveis precisam do mesmo dado",
    },
    {
      id: "interview-3",
      question: "Qual abordagem ajuda a melhorar performance de listas grandes?",
      options: ["Virtualizacao", "Mais useEffect", "setInterval", "Inline styles"],
      correctAnswer: "Virtualizacao",
    },
    {
      id: "interview-4",
      question: "Como evitar re-render desnecessario em componentes React?",
      options: [
        "memoizacao com React.memo e useMemo",
        "Adicionar mais estados",
        "Mutar props",
        "Remover keys",
      ],
      correctAnswer: "memoizacao com React.memo e useMemo",
    },
    {
      id: "interview-5",
      question: "Qual pratica melhora acessibilidade em formularios?",
      options: [
        "Placeholder sem label",
        "Labels associadas e mensagens de erro claras",
        "Apenas cores",
        "Remover foco visual",
      ],
      correctAnswer: "Labels associadas e mensagens de erro claras",
    },
    {
      id: "interview-6",
      question: "O que e mobile-first em CSS?",
      options: [
        "Criar layout primeiro para desktop",
        "Comecar pelos menores breakpoints e escalar",
        "Usar apenas media query max-width",
        "Evitar responsividade",
      ],
      correctAnswer: "Comecar pelos menores breakpoints e escalar",
    },
    {
      id: "interview-7",
      question: "Qual a diferenca entre localStorage e sessionStorage?",
      options: [
        "Sao iguais",
        "localStorage persiste alem da sessao, sessionStorage nao",
        "sessionStorage e no servidor",
        "localStorage expira em 5 minutos",
      ],
      correctAnswer: "localStorage persiste alem da sessao, sessionStorage nao",
    },
    {
      id: "interview-8",
      question: "Qual estrategia e boa para consumir API no frontend moderno?",
      options: [
        "fetch/axios com tratamento de loading e erro",
        "Apenas console.log",
        "Sempre sync request",
        "Executar request dentro de render",
      ],
      correctAnswer: "fetch/axios com tratamento de loading e erro",
    },
    {
      id: "interview-9",
      question: "O que e code splitting no contexto de React?",
      options: [
        "Dividir CSS em arquivos",
        "Carregar partes do bundle sob demanda",
        "Quebrar um componente em funcoes pequenas apenas",
        "Minificar HTML",
      ],
      correctAnswer: "Carregar partes do bundle sob demanda",
    },
    {
      id: "interview-10",
      question: "Qual resposta demonstra boa postura sobre testes em frontend?",
      options: [
        "Nao precisa testar UI",
        "Priorizar testes de comportamento critico com unitarios e integracao",
        "Apenas snapshots sempre",
        "Testar so no final do projeto",
      ],
      correctAnswer: "Priorizar testes de comportamento critico com unitarios e integracao",
    },
  ],
};