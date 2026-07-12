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
      question:
        "Qual utilitario seleciona apenas algumas propriedades de um tipo?",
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
      question:
        "Qual opcao de compilador melhora seguranca para nulos e indefinidos?",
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
    {
      id: "ts-11",
      question: "Qual tipo representa qualquer valor sem verificacao de tipos?",
      options: ["unknown", "any", "never", "void"],
      correctAnswer: "any",
    },
    {
      id: "ts-12",
      question:
        "Qual tipo e mais seguro que any por exigir verificacao antes do uso?",
      options: ["never", "unknown", "object", "void"],
      correctAnswer: "unknown",
    },
    {
      id: "ts-13",
      question:
        "Qual tipo representa ausencia de valor retornado por uma funcao?",
      options: ["null", "never", "void", "undefined"],
      correctAnswer: "void",
    },
    {
      id: "ts-14",
      question: "Qual keyword permite que uma interface herde outra interface?",
      options: ["implements", "extends", "inherits", "super"],
      correctAnswer: "extends",
    },
    {
      id: "ts-15",
      question: "Qual recurso permite definir um contrato para objetos?",
      options: ["enum", "interface", "namespace", "module"],
      correctAnswer: "interface",
    },
    {
      id: "ts-16",
      question: "Qual utilitario torna todas as propriedades obrigatorias?",
      options: ["Partial<T>", "Readonly<T>", "Required<T>", "Pick<T>"],
      correctAnswer: "Required<T>",
    },
    {
      id: "ts-17",
      question: "Qual utilitario torna todas as propriedades somente leitura?",
      options: ["Readonly<T>", "Partial<T>", "Required<T>", "Freeze<T>"],
      correctAnswer: "Readonly<T>",
    },
    {
      id: "ts-18",
      question:
        "Qual utilitario cria um objeto a partir de um conjunto de chaves?",
      options: ["Record<K, T>", "Pick<T>", "Map<T>", "Object<T>"],
      correctAnswer: "Record<K, T>",
    },
    {
      id: "ts-19",
      question: "Qual operador e usado para tipos de intersecao?",
      options: ["|", "&", "=>", "?"],
      correctAnswer: "&",
    },
    {
      id: "ts-20",
      question: "Qual utilitario remove tipos de uma uniao?",
      options: ["Extract<T, U>", "Exclude<T, U>", "Omit<T>", "Pick<T>"],
      correctAnswer: "Exclude<T, U>",
    },
    {
      id: "ts-21",
      question: "Qual utilitario extrai tipos de uma uniao?",
      options: ["Extract<T, U>", "Exclude<T, U>", "Record<T>", "Readonly<T>"],
      correctAnswer: "Extract<T, U>",
    },
    {
      id: "ts-22",
      question: "Qual keyword define uma enumeracao?",
      options: ["enum", "const", "type", "interface"],
      correctAnswer: "enum",
    },
    {
      id: "ts-23",
      question: "Qual keyword declara uma variavel cujo tipo nao pode mudar?",
      options: ["let", "const", "readonly", "var"],
      correctAnswer: "const",
    },
    {
      id: "ts-24",
      question: "Qual sintaxe define um array de numeros?",
      options: ["number[]", "array<number>", "numbers[]", "ArrayNumber"],
      correctAnswer: "number[]",
    },
    {
      id: "ts-25",
      question: "Qual generico tambem representa um array de strings?",
      options: [
        "List<string>",
        "Array<string>",
        "Strings[]",
        "Collection<string>",
      ],
      correctAnswer: "Array<string>",
    },
    {
      id: "ts-26",
      question:
        "Qual operador verifica o tipo de uma variavel em tempo de execucao?",
      options: ["typeof", "instanceof", "is", "check"],
      correctAnswer: "typeof",
    },
    {
      id: "ts-27",
      question:
        "Qual operador verifica se um objeto e instancia de uma classe?",
      options: ["typeof", "instanceof", "implements", "extends"],
      correctAnswer: "instanceof",
    },
    {
      id: "ts-28",
      question:
        "Qual propriedade pode ser omitida usando o operador ? em interfaces?",
      options: ["Opcional", "Privada", "Protegida", "Publica"],
      correctAnswer: "Opcional",
    },
    {
      id: "ts-29",
      question: "Qual simbolo torna uma propriedade opcional?",
      options: ["!", "*", "?", "&"],
      correctAnswer: "?",
    },
    {
      id: "ts-30",
      question: "Qual keyword define uma classe abstrata?",
      options: ["virtual", "abstract", "base", "extends"],
      correctAnswer: "abstract",
    },
    {
      id: "ts-31",
      question:
        "Qual modificador permite acesso apenas dentro da propria classe?",
      options: ["public", "protected", "private", "readonly"],
      correctAnswer: "private",
    },
    {
      id: "ts-32",
      question: "Qual modificador permite acesso na classe e nas subclasses?",
      options: ["public", "private", "protected", "internal"],
      correctAnswer: "protected",
    },
    {
      id: "ts-33",
      question: "Qual modificador permite acesso de qualquer lugar?",
      options: ["public", "private", "protected", "readonly"],
      correctAnswer: "public",
    },
    {
      id: "ts-34",
      question:
        "Qual arquivo normalmente contem as configuracoes do compilador TypeScript?",
      options: ["package.json", "tsconfig.json", "config.ts", "compiler.json"],
      correctAnswer: "tsconfig.json",
    },
    {
      id: "ts-35",
      question: "Qual comando instala o TypeScript globalmente usando npm?",
      options: [
        "npm install typescript",
        "npm install -g typescript",
        "npm add typescript",
        "ts install",
      ],
      correctAnswer: "npm install -g typescript",
    },
    {
      id: "ts-36",
      question: "Qual comando compila um arquivo TypeScript?",
      options: [
        "node arquivo.ts",
        "tsc arquivo.ts",
        "npm run ts",
        "compile arquivo.ts",
      ],
      correctAnswer: "tsc arquivo.ts",
    },
    {
      id: "ts-37",
      question: "Qual extensao de arquivo e usada para TypeScript?",
      options: [".js", ".jsx", ".ts", ".tsxx"],
      correctAnswer: ".ts",
    },
    {
      id: "ts-38",
      question:
        "Qual extensao e usada para componentes React escritos em TypeScript?",
      options: [".tsx", ".jsx", ".ts", ".react"],
      correctAnswer: ".tsx",
    },
    {
      id: "ts-39",
      question:
        "Qual palavra-chave permite inferencia de tipo automaticamente?",
      options: ["var", "let", "const", "Todas as anteriores"],
      correctAnswer: "Todas as anteriores",
    },
    {
      id: "ts-40",
      question: "Qual recurso permite reutilizar tipos parametrizados?",
      options: ["Enums", "Generics", "Namespaces", "Decorators"],
      correctAnswer: "Generics",
    },
    {
      id: "ts-41",
      question: "Qual operador informa ao compilador que um valor nao e nulo?",
      options: ["?", "!", "??", "&"],
      correctAnswer: "!",
    },
    {
      id: "ts-42",
      question:
        "Qual operador fornece um valor padrao quando o valor e null ou undefined?",
      options: ["||", "&&", "??", "?."],
      correctAnswer: "??",
    },
    {
      id: "ts-43",
      question: "Qual operador permite acessar propriedades de forma segura?",
      options: ["?.", "!!", "::", "??"],
      correctAnswer: "?.",
    },
    {
      id: "ts-44",
      question: "Qual recurso permite criar alias para tipos existentes?",
      options: ["interface", "type", "enum", "namespace"],
      correctAnswer: "type",
    },
    {
      id: "ts-45",
      question: "Qual tipo representa um conjunto fixo de valores?",
      options: ["interface", "enum", "Record", "Partial"],
      correctAnswer: "enum",
    },
    {
      id: "ts-46",
      question:
        "Qual configuracao ativa praticamente todas as verificacoes rigorosas do compilador?",
      options: ["strict", "safe", "secure", "typed"],
      correctAnswer: "strict",
    },
    {
      id: "ts-47",
      question:
        "Qual recurso permite declarar tipos para bibliotecas JavaScript?",
      options: [
        "Arquivos .d.ts",
        "Arquivos .json",
        "Arquivos .map",
        "Arquivos .lib",
      ],
      correctAnswer: "Arquivos .d.ts",
    },
    {
      id: "ts-48",
      question: "Qual comando gera um arquivo tsconfig.json?",
      options: ["tsc --init", "npm init ts", "ts init", "typescript init"],
      correctAnswer: "tsc --init",
    },
    {
      id: "ts-49",
      question: "Qual palavra-chave permite exportar membros de um modulo?",
      options: ["share", "export", "public", "module"],
      correctAnswer: "export",
    },
    {
      id: "ts-50",
      question: "Qual palavra-chave importa membros de outro modulo?",
      options: ["require", "include", "import", "using"],
      correctAnswer: "import",
    },
  ],
};
