import { QuizTheme } from "../type/types";

export const cssTheme: QuizTheme = {
  id: "css",
  title: "CSS",
  description: "Layout, responsividade e especificidade",
  icon: "css",
  questions: [
    {
      id: "css-1",
      question:
        "Qual unidade e recomendada para fonte responsiva baseada no root?",
      options: ["px", "em", "rem", "%"],
      correctAnswer: "rem",
    },
    {
      id: "css-2",
      question: "Qual propriedade cria um container flexivel?",
      options: [
        "display: block",
        "display: grid",
        "display: flex",
        "position: flex",
      ],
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
      question:
        "Qual propriedade controla o espacamento interno de um elemento?",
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
      options: [
        "align-items",
        "justify-content",
        "align-content",
        "place-items",
      ],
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
      question:
        "Qual funcao cria layout em colunas e linhas de forma bidimensional?",
      options: ["Flexbox", "Grid", "Float", "Inline-block"],
      correctAnswer: "Grid",
    },
    {
      id: "css-11",
      question: "Qual propriedade altera a cor do texto?",
      options: ["font-color", "text-color", "color", "foreground"],
      correctAnswer: "color",
    },
    {
      id: "css-12",
      question: "Qual propriedade define a largura de um elemento?",
      options: ["size", "width", "length", "max-size"],
      correctAnswer: "width",
    },
    {
      id: "css-13",
      question: "Qual propriedade define a altura de um elemento?",
      options: ["height", "size", "length", "max-height"],
      correctAnswer: "height",
    },
    {
      id: "css-14",
      question:
        "Qual propriedade controla o espacamento externo de um elemento?",
      options: ["padding", "margin", "gap", "spacing"],
      correctAnswer: "margin",
    },
    {
      id: "css-15",
      question: "Qual seletor seleciona um elemento pelo id?",
      options: [".id", "#id", "*id", "id"],
      correctAnswer: "#id",
    },
    {
      id: "css-16",
      question: "Qual seletor universal seleciona todos os elementos?",
      options: ["*", ".", "#", ":"],
      correctAnswer: "*",
    },
    {
      id: "css-17",
      question: "Qual propriedade define a espessura da borda?",
      options: ["border-width", "border-size", "outline-width", "line-width"],
      correctAnswer: "border-width",
    },
    {
      id: "css-18",
      question: "Qual propriedade define a cor da borda?",
      options: ["border-color", "outline-color", "color", "stroke"],
      correctAnswer: "border-color",
    },
    {
      id: "css-19",
      question: "Qual propriedade define o estilo da borda?",
      options: ["border-style", "border-type", "outline-style", "border-mode"],
      correctAnswer: "border-style",
    },
    {
      id: "css-20",
      question: "Qual propriedade define a transparencia de um elemento?",
      options: ["opacity", "visibility", "alpha", "transparent"],
      correctAnswer: "opacity",
    },
    {
      id: "css-21",
      question: "Qual propriedade adiciona sombra ao texto?",
      options: ["text-shadow", "font-shadow", "shadow", "box-shadow"],
      correctAnswer: "text-shadow",
    },
    {
      id: "css-22",
      question: "Qual propriedade adiciona sombra a um elemento?",
      options: ["shadow", "box-shadow", "element-shadow", "drop-shadow"],
      correctAnswer: "box-shadow",
    },
    {
      id: "css-23",
      question: "Qual propriedade altera o tamanho da fonte?",
      options: ["font-size", "text-size", "size", "font-scale"],
      correctAnswer: "font-size",
    },
    {
      id: "css-24",
      question: "Qual propriedade altera a familia da fonte?",
      options: ["font-family", "font-face", "family", "text-family"],
      correctAnswer: "font-family",
    },
    {
      id: "css-25",
      question: "Qual propriedade deixa o texto em negrito?",
      options: ["font-style", "font-weight", "text-weight", "bold"],
      correctAnswer: "font-weight",
    },
    {
      id: "css-26",
      question: "Qual propriedade deixa o texto em italico?",
      options: ["font-style", "font-weight", "text-style", "italic"],
      correctAnswer: "font-style",
    },
    {
      id: "css-27",
      question: "Qual propriedade controla o alinhamento do texto?",
      options: ["align-text", "text-align", "justify", "font-align"],
      correctAnswer: "text-align",
    },
    {
      id: "css-28",
      question: "Qual propriedade controla o espaco entre linhas?",
      options: ["line-height", "letter-spacing", "word-spacing", "spacing"],
      correctAnswer: "line-height",
    },
    {
      id: "css-29",
      question: "Qual propriedade controla o espaco entre letras?",
      options: [
        "letter-spacing",
        "line-height",
        "word-spacing",
        "font-spacing",
      ],
      correctAnswer: "letter-spacing",
    },
    {
      id: "css-30",
      question: "Qual propriedade controla o espaco entre palavras?",
      options: [
        "word-spacing",
        "letter-spacing",
        "line-spacing",
        "text-spacing",
      ],
      correctAnswer: "word-spacing",
    },
    {
      id: "css-31",
      question:
        "Qual propriedade oculta o conteudo que ultrapassa os limites do elemento?",
      options: ["overflow", "hidden", "clip", "display"],
      correctAnswer: "overflow",
    },
    {
      id: "css-32",
      question:
        "Qual valor de display torna um elemento invisivel e remove seu espaco?",
      options: [
        "visibility: hidden",
        "display: none",
        "opacity: 0",
        "display: hidden",
      ],
      correctAnswer: "display: none",
    },
    {
      id: "css-33",
      question:
        "Qual propriedade controla a ordem de sobreposicao dos elementos?",
      options: ["order", "layer", "z-index", "stack"],
      correctAnswer: "z-index",
    },
    {
      id: "css-34",
      question:
        "Qual valor de position fixa um elemento na janela do navegador?",
      options: ["relative", "fixed", "sticky", "absolute"],
      correctAnswer: "fixed",
    },
    {
      id: "css-35",
      question:
        "Qual valor de position mantem o elemento fixo ao rolar ate um limite?",
      options: ["fixed", "sticky", "relative", "absolute"],
      correctAnswer: "sticky",
    },
    {
      id: "css-36",
      question: "Qual propriedade define a direcao dos itens no Flexbox?",
      options: [
        "flex-direction",
        "justify-content",
        "align-items",
        "flex-wrap",
      ],
      correctAnswer: "flex-direction",
    },
    {
      id: "css-37",
      question:
        "Qual propriedade permite que itens Flexbox quebrem para outra linha?",
      options: ["flex-wrap", "wrap-items", "flex-flow", "overflow"],
      correctAnswer: "flex-wrap",
    },
    {
      id: "css-38",
      question:
        "Qual propriedade define o espacamento entre itens no Flexbox e Grid?",
      options: ["margin", "padding", "gap", "spacing"],
      correctAnswer: "gap",
    },
    {
      id: "css-39",
      question: "Qual propriedade alinha itens no eixo cruzado do Flexbox?",
      options: [
        "justify-content",
        "align-items",
        "align-self",
        "place-content",
      ],
      correctAnswer: "align-items",
    },
    {
      id: "css-40",
      question: "Qual propriedade define o numero de colunas no CSS Grid?",
      options: [
        "grid-columns",
        "grid-template-columns",
        "columns",
        "grid-layout",
      ],
      correctAnswer: "grid-template-columns",
    },
    {
      id: "css-41",
      question: "Qual propriedade define o numero de linhas no CSS Grid?",
      options: ["grid-template-rows", "grid-rows", "rows", "grid-layout"],
      correctAnswer: "grid-template-rows",
    },
    {
      id: "css-42",
      question:
        "Qual pseudo-classe aplica estilo quando o mouse passa sobre um elemento?",
      options: [":hover", ":focus", ":active", ":visited"],
      correctAnswer: ":hover",
    },
    {
      id: "css-43",
      question: "Qual pseudo-classe aplica estilo quando um campo recebe foco?",
      options: [":hover", ":focus", ":checked", ":active"],
      correctAnswer: ":focus",
    },
    {
      id: "css-44",
      question: "Qual pseudo-classe representa um checkbox marcado?",
      options: [":selected", ":checked", ":active", ":enabled"],
      correctAnswer: ":checked",
    },
    {
      id: "css-45",
      question: "Qual pseudo-elemento estiliza a primeira linha de um texto?",
      options: ["::before", "::after", "::first-line", "::first-letter"],
      correctAnswer: "::first-line",
    },
    {
      id: "css-46",
      question: "Qual pseudo-elemento estiliza a primeira letra de um texto?",
      options: ["::before", "::first-letter", "::first-line", "::selection"],
      correctAnswer: "::first-letter",
    },
    {
      id: "css-47",
      question: "Qual pseudo-elemento insere conteudo antes de um elemento?",
      options: ["::before", "::after", "::prepend", "::start"],
      correctAnswer: "::before",
    },
    {
      id: "css-48",
      question: "Qual pseudo-elemento insere conteudo depois de um elemento?",
      options: ["::after", "::before", "::append", "::end"],
      correctAnswer: "::after",
    },
    {
      id: "css-49",
      question:
        "Qual propriedade e utilizada para criar animacoes simples entre estados?",
      options: ["transition", "animation", "transform", "motion"],
      correctAnswer: "transition",
    },
    {
      id: "css-50",
      question:
        "Qual propriedade permite rotacionar, escalar ou mover um elemento?",
      options: ["translate", "transform", "animation", "transition"],
      correctAnswer: "transform",
    },
  ],
};
