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
      options: [
        "A cada render",
        "Apenas ao montar",
        "Apenas ao desmontar",
        "Nunca",
      ],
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
      question:
        "Qual nome se da ao processo de atualizar UI apos mudanca de estado?",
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
      question:
        "Qual recurso permite renderizar filhos fora da hierarquia DOM pai?",
      options: ["Suspense", "Portals", "StrictMode", "Concurrent"],
      correctAnswer: "Portals",
    },
    {
      id: "react-11",
      question: "Qual hook e utilizado para executar efeitos colaterais?",
      options: ["useState", "useEffect", "useMemo", "useRef"],
      correctAnswer: "useEffect",
    },
    {
      id: "react-12",
      question: "Qual hook memoriza uma funcao entre renderizacoes?",
      options: ["useMemo", "useCallback", "useEffect", "useReducer"],
      correctAnswer: "useCallback",
    },
    {
      id: "react-13",
      question: "Qual hook permite consumir valores do Context API?",
      options: ["useState", "useContext", "useMemo", "useRef"],
      correctAnswer: "useContext",
    },
    {
      id: "react-14",
      question:
        "Qual componente permite agrupar elementos sem adicionar um no DOM?",
      options: ["Container", "Fragment", "Wrapper", "Section"],
      correctAnswer: "Fragment",
    },
    {
      id: "react-15",
      question: "Qual sintaxe curta representa um Fragment?",
      options: ["<> </>", "<Fragment/>", "<Group/>", "<></Fragment>"],
      correctAnswer: "<> </>",
    },
    {
      id: "react-16",
      question: "Qual hook gera identificadores unicos para acessibilidade?",
      options: ["useKey", "useId", "useRef", "useUnique"],
      correctAnswer: "useId",
    },
    {
      id: "react-17",
      question: "Qual hook e executado antes da pintura da tela?",
      options: ["useEffect", "useLayoutEffect", "useMemo", "useReducer"],
      correctAnswer: "useLayoutEffect",
    },
    {
      id: "react-18",
      question: "Qual funcao cria um novo contexto?",
      options: ["createContext", "newContext", "Context.create", "useContext"],
      correctAnswer: "createContext",
    },
    {
      id: "react-19",
      question: "Qual componente fornece valores para um Context?",
      options: ["Provider", "Consumer", "Wrapper", "Container"],
      correctAnswer: "Provider",
    },
    {
      id: "react-20",
      question: "Qual componente consome valores de um Context sem hooks?",
      options: ["Consumer", "Provider", "Fragment", "Portal"],
      correctAnswer: "Consumer",
    },
    {
      id: "react-21",
      question: "Qual recurso carrega componentes sob demanda?",
      options: ["React.lazy", "React.memo", "React.cache", "React.load"],
      correctAnswer: "React.lazy",
    },
    {
      id: "react-22",
      question: "Qual componente trata o carregamento de componentes lazy?",
      options: ["Loader", "Suspense", "Fallback", "Boundary"],
      correctAnswer: "Suspense",
    },
    {
      id: "react-23",
      question:
        "Qual funcao memoriza um componente evitando re-render desnecessario?",
      options: ["React.memo", "useMemo", "useCallback", "memoize"],
      correctAnswer: "React.memo",
    },
    {
      id: "react-24",
      question: "Qual propriedade permite passar dados para um componente?",
      options: ["props", "state", "context", "param"],
      correctAnswer: "props",
    },
    {
      id: "react-25",
      question: "Qual recurso permite compartilhar estado entre componentes?",
      options: ["Props", "Context API", "CSS Modules", "Fragments"],
      correctAnswer: "Context API",
    },
    {
      id: "react-26",
      question:
        "Qual hook retorna o estado atual e uma funcao para atualiza-lo?",
      options: ["useRef", "useState", "useMemo", "useEffect"],
      correctAnswer: "useState",
    },
    {
      id: "react-27",
      question: "Qual tecnica melhora performance evitando recriar funcoes?",
      options: ["useMemo", "useCallback", "useState", "useRef"],
      correctAnswer: "useCallback",
    },
    {
      id: "react-28",
      question: "Qual hook deve ser usado para requisicoes HTTP normalmente?",
      options: ["useEffect", "useMemo", "useRef", "useId"],
      correctAnswer: "useEffect",
    },
    {
      id: "react-29",
      question: "Qual atributo identifica unicamente elementos em listas?",
      options: ["id", "key", "index", "name"],
      correctAnswer: "key",
    },
    {
      id: "react-30",
      question: "Qual biblioteca e amplamente utilizada para rotas em React?",
      options: ["React Navigation", "React Router", "Next Router", "RouteJS"],
      correctAnswer: "React Router",
    },
    {
      id: "react-31",
      question: "Qual componente define uma rota no React Router?",
      options: ["<Link>", "<Route>", "<Navigate>", "<RouterLink>"],
      correctAnswer: "<Route>",
    },
    {
      id: "react-32",
      question: "Qual componente cria navegacao sem recarregar a pagina?",
      options: ["<a>", "<Link>", "<Navigate>", "<Redirect>"],
      correctAnswer: "<Link>",
    },
    {
      id: "react-33",
      question: "Qual hook do React Router acessa parametros da URL?",
      options: ["useLocation", "useParams", "useNavigate", "useRoute"],
      correctAnswer: "useParams",
    },
    {
      id: "react-34",
      question: "Qual hook do React Router permite navegacao programatica?",
      options: ["useHistory", "useNavigate", "useRoute", "useLocation"],
      correctAnswer: "useNavigate",
    },
    {
      id: "react-35",
      question: "Qual hook retorna informacoes da URL atual?",
      options: ["useNavigate", "useLocation", "useParams", "usePath"],
      correctAnswer: "useLocation",
    },
    {
      id: "react-36",
      question:
        "Qual conceito representa componentes que recebem outros componentes como filhos?",
      options: ["Composition", "Inheritance", "Mixins", "Portals"],
      correctAnswer: "Composition",
    },
    {
      id: "react-37",
      question: "Qual propriedade contem os elementos filhos de um componente?",
      options: ["children", "props", "content", "elements"],
      correctAnswer: "children",
    },
    {
      id: "react-38",
      question: "Qual metodo atualiza estado baseado no valor anterior?",
      options: [
        "setState(valor)",
        "setState(prev => ...)",
        "updateState()",
        "changeState()",
      ],
      correctAnswer: "setState(prev => ...)",
    },
    {
      id: "react-39",
      question: "Qual pratica ajuda a evitar re-render desnecessario?",
      options: [
        "React.memo",
        "Criar funcoes dentro do render",
        "Mutar props",
        "Usar index como key sempre",
      ],
      correctAnswer: "React.memo",
    },
    {
      id: "react-40",
      question:
        "Qual hook e indicado para estados complexos com varias transicoes?",
      options: ["useState", "useReducer", "useMemo", "useRef"],
      correctAnswer: "useReducer",
    },
    {
      id: "react-41",
      question: "O que o Virtual DOM faz?",
      options: [
        "Compara alteracoes antes de atualizar o DOM real",
        "Substitui o HTML",
        "Executa CSS",
        "Armazena dados do usuario",
      ],
      correctAnswer: "Compara alteracoes antes de atualizar o DOM real",
    },
    {
      id: "react-42",
      question: "Qual recurso permite dividir o bundle da aplicacao?",
      options: ["React.lazy", "React.memo", "Context API", "StrictMode"],
      correctAnswer: "React.lazy",
    },
    {
      id: "react-43",
      question:
        "Qual componente ajuda a identificar problemas durante o desenvolvimento?",
      options: ["StrictMode", "Fragment", "Portal", "Provider"],
      correctAnswer: "StrictMode",
    },
    {
      id: "react-44",
      question: "Qual tecnica e recomendada para formularios controlados?",
      options: [
        "Controlar o valor com estado",
        "Manipular apenas o DOM",
        "Usar document.getElementById",
        "Nao utilizar estado",
      ],
      correctAnswer: "Controlar o valor com estado",
    },
    {
      id: "react-45",
      question:
        "Qual evento normalmente atualiza o estado de um input controlado?",
      options: ["onLoad", "onChange", "onFocus", "onSubmit"],
      correctAnswer: "onChange",
    },
    {
      id: "react-46",
      question: "Qual evento e disparado ao enviar um formulario?",
      options: ["onClick", "onSubmit", "onChange", "onLoad"],
      correctAnswer: "onSubmit",
    },
    {
      id: "react-47",
      question:
        "Qual hook personalizado e criado a partir da combinacao de outros hooks?",
      options: ["Custom Hook", "Provider", "Reducer", "Portal"],
      correctAnswer: "Custom Hook",
    },
    {
      id: "react-48",
      question: "Qual convencao de nome e recomendada para Custom Hooks?",
      options: [
        "Iniciar com use",
        "Iniciar com hook",
        "Iniciar com get",
        "Iniciar com create",
      ],
      correctAnswer: "Iniciar com use",
    },
    {
      id: "react-49",
      question:
        "Qual biblioteca e mais utilizada para requisicoes HTTP em React?",
      options: ["Axios", "Bootstrap", "Redux", "Vite"],
      correctAnswer: "Axios",
    },
    {
      id: "react-50",
      question: "Qual objetivo principal do React?",
      options: [
        "Construir interfaces de usuario reutilizaveis",
        "Criar bancos de dados",
        "Gerenciar servidores",
        "Compilar TypeScript",
      ],
      correctAnswer: "Construir interfaces de usuario reutilizaveis",
    },
  ],
};
