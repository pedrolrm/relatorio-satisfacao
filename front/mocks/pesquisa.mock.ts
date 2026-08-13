export type PerguntaEscala = {
  tipo: "escala";
  label: string;
  analise: string;
  escala: { minimo: number; maximo: number };
};

export type PerguntaMultiplaEscolha = {
  tipo: "multipla_escolha";
  label: string;
  analise: string;
  opcoes: string[];
};

export type PerguntaTexto = {
  tipo: "texto";
  label: string;
  analise: string;
};

export type Pergunta =
  | PerguntaEscala
  | PerguntaMultiplaEscolha
  | PerguntaTexto;

export type SecaoPesquisa = {
  numero: string;
  titulo: string;
  intro: string;
  legenda: string;
  perguntas: Pergunta[];
};

export const secoes: SecaoPesquisa[] = [
  {
    numero: "01",
    titulo: "Satisfação",
    intro: "Visão geral sobre a satisfação dos membros.",
    legenda: "Resultados consolidados da pesquisa.",
    perguntas: [
      {
        tipo: "escala",
        label: "De 1 a 10, o quanto você se sente satisfeito?",
        analise: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
        escala: { minimo: 1, maximo: 10 },
      },
      {
        tipo: "escala",
        label: "Quais fatores mais contribuem para sua satisfação?",
        analise: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
        escala: { minimo: 1, maximo: 10 },
      },
      {
        tipo: "escala",
        label: "O que poderia ser melhorado para aumentar sua satisfação?",
        analise: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
        escala: { minimo: 1, maximo: 10 },
      },

    ],
  },
  {
    numero: "02",
    titulo: "Crescimento Profissional",
    intro: "Percepção sobre a evolução profissional dentro da CJR.",
    legenda: "Resultados consolidados da pesquisa.",
    perguntas: [
      {
        tipo: "escala",
        label: "De 1 a 10, o quanto você sente que está desenvolvendo habilidades de liderança?",
        analise: "Lorem ipsum dolor sit amet...",
        escala: { minimo: 1, maximo: 10 },
      },
      {
        tipo: "escala",
        label: "De 1 a 10, o quanto você sente que está desenvolvendo habilidades de gestão?",
        analise: "Lorem ipsum dolor sit amet...",
        escala: { minimo: 1, maximo: 10 },
      },
            {
        tipo: "escala",
        label: "O que poderia ser melhorado para aumentar sua satisfação?",
        analise: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
        escala: { minimo: 1, maximo: 10 },
      },
      
    ],
  },
  {
    numero: "03",
    titulo: "Carga e Estresse",
    intro: "Percepção sobre a relação entre demandas e disponibilidade.",
    legenda: "Resultados consolidados da pesquisa.",
    perguntas: [
      {
        tipo: "escala",
        label: "De 1 a 10, o quanto sua carga é compatível com o tempo disponível?",
        analise: "Lorem ipsum dolor sit amet...",
        escala: { minimo: 1, maximo: 10 },
      },
    ],
  },
];

export const pesquisaMock = {
  titulo: "Pesquisa de Satisfação de Membro",
  mes: "JULHO 2026",
  logoSrc: "/Logo_CJR.svg",
  iconeSrc: "/Foca_footer.png",
  imagemFundoSrc: "/imagem_fundo_header.png",
  secoes,
};
