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
      question:
        "Qual estrutura e melhor para pares chave-valor com chave string?",
      options: ["Array", "Map", "Object", "Set"],
      correctAnswer: "Object",
    },
    {
      id: "js-4",
      question: "Qual metodo converte objeto JSON em objeto JavaScript?",
      options: [
        "JSON.toObject",
        "JSON.parse",
        "JSON.stringify",
        "Object.fromJSON",
      ],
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
      question:
        "Qual metodo interrompe iteracao ao encontrar o primeiro elemento valido?",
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
    {
      id: "js-11",
      question: "Qual metodo remove o ultimo elemento de um array?",
      options: ["shift", "pop", "remove", "delete"],
      correctAnswer: "pop",
    },
    {
      id: "js-12",
      question: "Qual metodo remove o primeiro elemento de um array?",
      options: ["pop", "shift", "splice", "slice"],
      correctAnswer: "shift",
    },
    {
      id: "js-13",
      question: "Qual metodo adiciona um elemento no inicio de um array?",
      options: ["push", "prepend", "unshift", "concat"],
      correctAnswer: "unshift",
    },
    {
      id: "js-14",
      question:
        "Qual metodo cria um novo array contendo apenas os elementos que atendem uma condicao?",
      options: ["map", "filter", "find", "reduce"],
      correctAnswer: "filter",
    },
    {
      id: "js-15",
      question: "Qual metodo reduz um array a um unico valor?",
      options: ["reduce", "map", "filter", "find"],
      correctAnswer: "reduce",
    },
    {
      id: "js-16",
      question:
        "Qual metodo verifica se pelo menos um elemento atende uma condicao?",
      options: ["every", "some", "find", "includes"],
      correctAnswer: "some",
    },
    {
      id: "js-17",
      question:
        "Qual metodo verifica se todos os elementos atendem uma condicao?",
      options: ["every", "some", "filter", "find"],
      correctAnswer: "every",
    },
    {
      id: "js-18",
      question: "Qual metodo verifica se um array contem determinado valor?",
      options: ["contains", "exists", "includes", "find"],
      correctAnswer: "includes",
    },
    {
      id: "js-19",
      question: "Qual metodo concatena dois ou mais arrays?",
      options: ["append", "concat", "merge", "join"],
      correctAnswer: "concat",
    },
    {
      id: "js-20",
      question: "Qual metodo cria uma copia superficial de parte de um array?",
      options: ["splice", "slice", "copy", "clone"],
      correctAnswer: "slice",
    },
    {
      id: "js-21",
      question:
        "Qual metodo altera um array adicionando ou removendo elementos?",
      options: ["slice", "splice", "replace", "filter"],
      correctAnswer: "splice",
    },
    {
      id: "js-22",
      question: "Qual operador espalha elementos de um array ou objeto?",
      options: ["...", "=>", "??", "&&"],
      correctAnswer: "...",
    },
    {
      id: "js-23",
      question: "Qual sintaxe permite extrair valores de arrays ou objetos?",
      options: ["Spread", "Destructuring", "Template Literal", "Closure"],
      correctAnswer: "Destructuring",
    },
    {
      id: "js-24",
      question: "Qual recurso permite inserir variaveis dentro de strings?",
      options: ["Concat", "Template Literal", "JSON", "Interpolation"],
      correctAnswer: "Template Literal",
    },
    {
      id: "js-25",
      question: "Qual simbolo delimita um Template Literal?",
      options: ['"', "'", "`", "~"],
      correctAnswer: "`",
    },
    {
      id: "js-26",
      question: "Qual palavra-chave declara uma variavel com escopo de bloco?",
      options: ["var", "const", "let", "static"],
      correctAnswer: "let",
    },
    {
      id: "js-27",
      question: "Qual palavra-chave declara uma constante?",
      options: ["let", "var", "const", "static"],
      correctAnswer: "const",
    },
    {
      id: "js-28",
      question: "Qual valor representa ausencia intencional de valor?",
      options: ["undefined", "null", "false", "0"],
      correctAnswer: "null",
    },
    {
      id: "js-29",
      question:
        "Qual valor indica que uma variavel foi declarada mas nao recebeu valor?",
      options: ["null", "undefined", "NaN", "false"],
      correctAnswer: "undefined",
    },
    {
      id: "js-30",
      question: "Qual funcao verifica se um valor nao e um numero?",
      options: ["isNaN()", "isNumber()", "Number()", "parseInt()"],
      correctAnswer: "isNaN()",
    },
    {
      id: "js-31",
      question: "Qual funcao converte uma string para numero inteiro?",
      options: ["parseInt()", "parseFloat()", "Number()", "toInteger()"],
      correctAnswer: "parseInt()",
    },
    {
      id: "js-32",
      question: "Qual funcao converte uma string para numero decimal?",
      options: ["parseFloat()", "parseInt()", "Number()", "toFloat()"],
      correctAnswer: "parseFloat()",
    },
    {
      id: "js-33",
      question:
        "Qual operador realiza atribuicao com valor padrao para null ou undefined?",
      options: ["||", "&&", "??", "?."],
      correctAnswer: "??",
    },
    {
      id: "js-34",
      question:
        "Qual operador permite acessar propriedades sem gerar erro caso sejam undefined?",
      options: ["??", "?.", "&&", "||"],
      correctAnswer: "?.",
    },
    {
      id: "js-35",
      question:
        "Qual estrutura repete um bloco enquanto uma condicao for verdadeira?",
      options: ["for", "while", "switch", "if"],
      correctAnswer: "while",
    },
    {
      id: "js-36",
      question: "Qual estrutura percorre propriedades de um objeto?",
      options: ["for...of", "for...in", "while", "map"],
      correctAnswer: "for...in",
    },
    {
      id: "js-37",
      question: "Qual estrutura percorre elementos iteraveis como arrays?",
      options: ["for...in", "for...of", "forEach", "loop"],
      correctAnswer: "for...of",
    },
    {
      id: "js-38",
      question: "Qual objeto representa uma colecao de valores unicos?",
      options: ["Object", "Set", "Map", "Array"],
      correctAnswer: "Set",
    },
    {
      id: "js-39",
      question: "Qual objeto permite chaves de qualquer tipo?",
      options: ["Object", "Array", "Map", "Set"],
      correctAnswer: "Map",
    },
    {
      id: "js-40",
      question: "Qual metodo converte um objeto JavaScript em JSON?",
      options: [
        "JSON.stringify",
        "JSON.parse",
        "Object.toJSON",
        "JSON.convert",
      ],
      correctAnswer: "JSON.stringify",
    },
    {
      id: "js-41",
      question: "Qual palavra-chave cria uma Promise manualmente?",
      options: ["Promise", "async", "await", "resolve"],
      correctAnswer: "Promise",
    },
    {
      id: "js-42",
      question:
        "Qual metodo executa varias Promises em paralelo e falha se uma delas falhar?",
      options: [
        "Promise.all()",
        "Promise.any()",
        "Promise.race()",
        "Promise.resolve()",
      ],
      correctAnswer: "Promise.all()",
    },
    {
      id: "js-43",
      question:
        "Qual metodo executa quando qualquer Promise e concluida primeiro?",
      options: [
        "Promise.race()",
        "Promise.all()",
        "Promise.any()",
        "Promise.wait()",
      ],
      correctAnswer: "Promise.race()",
    },
    {
      id: "js-44",
      question: "Qual palavra-chave declara uma funcao assincrona?",
      options: ["await", "async", "promise", "defer"],
      correctAnswer: "async",
    },
    {
      id: "js-45",
      question:
        "Qual metodo agenda uma funcao para executar apenas uma vez apos um tempo?",
      options: ["setInterval()", "setTimeout()", "delay()", "timer()"],
      correctAnswer: "setTimeout()",
    },
    {
      id: "js-46",
      question:
        "Qual metodo executa uma funcao repetidamente em intervalos definidos?",
      options: ["setTimeout()", "setInterval()", "repeat()", "loop()"],
      correctAnswer: "setInterval()",
    },
    {
      id: "js-47",
      question: "Qual metodo interrompe um setInterval()?",
      options: [
        "clearTimeout()",
        "clearInterval()",
        "stopInterval()",
        "cancelLoop()",
      ],
      correctAnswer: "clearInterval()",
    },
    {
      id: "js-48",
      question: "Qual metodo adiciona um ouvinte de eventos a um elemento?",
      options: ["onEvent()", "addEventListener()", "listen()", "attachEvent()"],
      correctAnswer: "addEventListener()",
    },
    {
      id: "js-49",
      question: "Qual propriedade retorna o elemento que disparou um evento?",
      options: [
        "event.target",
        "event.source",
        "event.element",
        "event.origin",
      ],
      correctAnswer: "event.target",
    },
    {
      id: "js-50",
      question: "Qual metodo impede o comportamento padrao de um evento?",
      options: [
        "event.stop()",
        "event.preventDefault()",
        "event.cancel()",
        "event.disable()",
      ],
      correctAnswer: "event.preventDefault()",
    },
  ],
};
