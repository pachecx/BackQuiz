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
      question:
        "Qual abordagem ajuda a melhorar performance de listas grandes?",
      options: [
        "Virtualizacao",
        "Mais useEffect",
        "setInterval",
        "Inline styles",
      ],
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
      correctAnswer:
        "Priorizar testes de comportamento critico com unitarios e integracao",
    },
    {
      id: "interview-11",
      question:
        "Por que o atributo key e importante ao renderizar listas no React?",
      options: [
        "Melhora a identificacao dos elementos durante a reconciliacao",
        "Apenas melhora o CSS",
        "Define a ordem alfabetica da lista",
        "Nao possui funcao",
      ],
      correctAnswer:
        "Melhora a identificacao dos elementos durante a reconciliacao",
    },
    {
      id: "interview-12",
      question:
        "Qual hook e utilizado para controlar estado em componentes funcionais?",
      options: ["useEffect", "useState", "useMemo", "useRef"],
      correctAnswer: "useState",
    },
    {
      id: "interview-13",
      question: "Quando o useEffect e executado sem array de dependencias?",
      options: [
        "Apenas na montagem",
        "Nunca",
        "Em toda renderizacao",
        "Apenas quando o estado muda",
      ],
      correctAnswer: "Em toda renderizacao",
    },
    {
      id: "interview-14",
      question: "Qual hook memoriza um valor calculado?",
      options: ["useCallback", "useMemo", "useState", "useContext"],
      correctAnswer: "useMemo",
    },
    {
      id: "interview-15",
      question: "Qual hook memoriza uma funcao?",
      options: ["useMemo", "useCallback", "useRef", "useEffect"],
      correctAnswer: "useCallback",
    },
    {
      id: "interview-16",
      question: "Qual hook permite acessar um elemento do DOM diretamente?",
      options: ["useState", "useRef", "useMemo", "useReducer"],
      correctAnswer: "useRef",
    },
    {
      id: "interview-17",
      question: "Qual e uma boa pratica ao consumir APIs?",
      options: [
        "Tratar loading, sucesso e erro",
        "Ignorar erros",
        "Executar varias requisicoes iguais",
        "Atualizar estado dentro do render",
      ],
      correctAnswer: "Tratar loading, sucesso e erro",
    },
    {
      id: "interview-18",
      question:
        "Qual codigo HTTP normalmente indica sucesso em uma requisicao?",
      options: ["200", "404", "500", "301"],
      correctAnswer: "200",
    },
    {
      id: "interview-19",
      question: "Qual codigo HTTP representa recurso nao encontrado?",
      options: ["200", "201", "404", "500"],
      correctAnswer: "404",
    },
    {
      id: "interview-20",
      question: "Qual codigo HTTP representa erro interno do servidor?",
      options: ["301", "401", "404", "500"],
      correctAnswer: "500",
    },
    {
      id: "interview-21",
      question: "Qual e uma vantagem do TypeScript em projetos Front-End?",
      options: [
        "Deteccao de erros durante o desenvolvimento",
        "Elimina a necessidade de testes",
        "Executa mais rapido que JavaScript",
        "Substitui o React",
      ],
      correctAnswer: "Deteccao de erros durante o desenvolvimento",
    },
    {
      id: "interview-22",
      question: "O que significa responsividade em uma aplicacao web?",
      options: [
        "Funcionar em diferentes tamanhos de tela",
        "Carregar apenas no desktop",
        "Ter muitas animacoes",
        "Usar apenas CSS Grid",
      ],
      correctAnswer: "Funcionar em diferentes tamanhos de tela",
    },
    {
      id: "interview-23",
      question:
        "Qual ferramenta e amplamente utilizada para controle de versao?",
      options: ["Docker", "Git", "Figma", "Postman"],
      correctAnswer: "Git",
    },
    {
      id: "interview-24",
      question: "O que faz um pull request?",
      options: [
        "Solicita a revisao de alteracoes antes da uniao",
        "Apaga um repositorio",
        "Executa testes automaticamente",
        "Cria uma branch local",
      ],
      correctAnswer: "Solicita a revisao de alteracoes antes da uniao",
    },
    {
      id: "interview-25",
      question: "Qual pratica ajuda a escrever codigo mais reutilizavel?",
      options: [
        "Criar componentes reutilizaveis",
        "Duplicar codigo",
        "Usar apenas CSS inline",
        "Evitar funcoes",
      ],
      correctAnswer: "Criar componentes reutilizaveis",
    },
    {
      id: "interview-26",
      question: "Como voce lidaria com um bug reportado por um usuario?",
      options: [
        "Reproduzir o problema antes de corrigir",
        "Ignorar se nao acontecer comigo",
        "Reescrever todo o projeto",
        "Atualizar dependencias sem investigar",
      ],
      correctAnswer: "Reproduzir o problema antes de corrigir",
    },
    {
      id: "interview-27",
      question:
        "Qual ferramenta e bastante utilizada para inspecionar requisicoes HTTP?",
      options: ["Figma", "Chrome DevTools", "Photoshop", "Excel"],
      correctAnswer: "Chrome DevTools",
    },
    {
      id: "interview-28",
      question: "O que significa SPA?",
      options: [
        "Single Page Application",
        "Simple Programming API",
        "Secure Public Access",
        "Server Process Application",
      ],
      correctAnswer: "Single Page Application",
    },
    {
      id: "interview-29",
      question: "Qual e uma vantagem das SPAs?",
      options: [
        "Experiencia mais fluida apos o carregamento inicial",
        "Nao utilizam JavaScript",
        "Nao fazem requisicoes HTTP",
        "Dispensam APIs",
      ],
      correctAnswer: "Experiencia mais fluida apos o carregamento inicial",
    },
    {
      id: "interview-30",
      question: "O que voce faria antes de iniciar uma nova funcionalidade?",
      options: [
        "Entender os requisitos",
        "Comecar a programar imediatamente",
        "Criar varias branches aleatorias",
        "Ignorar o design",
      ],
      correctAnswer: "Entender os requisitos",
    },
    {
      id: "interview-31",
      question:
        "Qual caracteristica e valorizada em um desenvolvedor Front-End?",
      options: [
        "Comunicacao e colaboracao",
        "Evitar feedback",
        "Trabalhar isoladamente sempre",
        "Nao documentar codigo",
      ],
      correctAnswer: "Comunicacao e colaboracao",
    },
    {
      id: "interview-32",
      question:
        "Como voce responderia quando nao souber uma tecnologia durante uma entrevista?",
      options: [
        "Ser honesto e demonstrar interesse em aprender",
        "Inventar uma resposta",
        "Mudar de assunto",
        "Encerrar a entrevista",
      ],
      correctAnswer: "Ser honesto e demonstrar interesse em aprender",
    },
    {
      id: "interview-33",
      question: "Qual e uma boa pratica ao nomear variaveis?",
      options: [
        "Usar nomes claros e descritivos",
        "Usar apenas letras aleatorias",
        "Sempre usar x e y",
        "Misturar idiomas sem criterio",
      ],
      correctAnswer: "Usar nomes claros e descritivos",
    },
    {
      id: "interview-34",
      question: "Qual vantagem de utilizar componentes pequenos?",
      options: [
        "Facilitam manutencao e reutilizacao",
        "Aumentam o tamanho do bundle",
        "Diminuem a legibilidade",
        "Impedem testes",
      ],
      correctAnswer: "Facilitam manutencao e reutilizacao",
    },
    {
      id: "interview-35",
      question: "Como voce prioriza tarefas quando ha varios bugs?",
      options: [
        "Considerando impacto e urgencia",
        "Escolhendo aleatoriamente",
        "Corrigindo apenas os mais faceis",
        "Esperando novas demandas",
      ],
      correctAnswer: "Considerando impacto e urgencia",
    },
    {
      id: "interview-36",
      question:
        "Qual e uma boa pratica para melhorar a performance de imagens?",
      options: [
        "Utilizar formatos otimizados e lazy loading",
        "Sempre usar PNG",
        "Usar imagens maiores que o necessario",
        "Carregar todas imediatamente",
      ],
      correctAnswer: "Utilizar formatos otimizados e lazy loading",
    },
    {
      id: "interview-37",
      question: "O que significa acessibilidade na web?",
      options: [
        "Permitir que pessoas com diferentes necessidades utilizem o sistema",
        "Apenas melhorar o design",
        "Criar mais animacoes",
        "Usar somente HTML",
      ],
      correctAnswer:
        "Permitir que pessoas com diferentes necessidades utilizem o sistema",
    },
    {
      id: "interview-38",
      question: "Qual ferramenta e comum para prototipacao de interfaces?",
      options: ["Figma", "Git", "Node.js", "Webpack"],
      correctAnswer: "Figma",
    },
    {
      id: "interview-39",
      question: "O que significa clean code?",
      options: [
        "Codigo legivel, organizado e facil de manter",
        "Codigo sem comentarios",
        "Codigo pequeno apenas",
        "Codigo escrito em uma unica funcao",
      ],
      correctAnswer: "Codigo legivel, organizado e facil de manter",
    },
    {
      id: "interview-40",
      question: "Qual atitude demonstra aprendizado continuo?",
      options: [
        "Estudar novas tecnologias e praticar regularmente",
        "Aprender apenas quando obrigado",
        "Evitar documentacao",
        "Parar de estudar apos conseguir emprego",
      ],
      correctAnswer: "Estudar novas tecnologias e praticar regularmente",
    },
  ],
};
