export type PerguntaEscala = {
  id: string;
  tipo: "escala";
  label: string;
  analise: string;
  citacao?: string;
  citacao_autor?: string;
  citacoes?: { texto: string; autor: string }[];
  escala: { minimo: number; maximo: number };
};

export type PerguntaMultiplaEscolha = {
  id: string;
  tipo: "multipla_escolha";
  label: string;
  analise: string;
  citacao?: string;
  citacao_autor?: string;
  citacoes?: { texto: string; autor: string }[];
  opcoes: string[];
};

export type PerguntaTexto = {
  id: string;
  tipo: "texto";
  label: string;
  analise: string;
  citacao?: string;
  citacao_autor?: string;
  citacoes?: { texto: string; autor: string }[];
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

export const estruturaFixa: SecaoPesquisa[] = [
  {
    numero: "01",
    titulo: "Satisfação",
    intro: "Visão geral sobre a satisfação dos membros.",
    legenda: "Análise baseada nos indicadores de experiência geral.",
    perguntas: [
      { id: "q_satisfacao", tipo: "escala", label: "De 1 a 10, quão satisfeito você está com sua experiência na CJR?", analise: "" },
      { id: "q_valorizado", tipo: "escala", label: "De 1 a 10, o quão você se sente valorizado na CJR?", analise: "" },
      { id: "q_pensou_sair", tipo: "texto", label: "Você já pensou em sair da CJR no último mês?", analise: "" },
      { id: "q_prob_sair", tipo: "escala", label: "De 1 a 10, qual a probabilidade de você sair da CJR nos próximos 3 meses?", analise: "" }
    ],
  },
  {
    numero: "02",
    titulo: "Crescimento Profissional",
    intro: "Percepção sobre o desenvolvimento de habilidades técnicas e de liderança.",
    legenda: "Indicadores de crescimento e aprendizado.",
    perguntas: [
      { id: "q_hab_tecnicas", tipo: "escala", label: "De 1 a 10, o quanto você sente que está desenvolvendo habilidades técnicas?", analise: "" },
      { id: "q_hab_lideranca", tipo: "escala", label: "De 1 a 10, o quanto você sente que está desenvolvendo habilidades de liderança?", analise: "" },
      { id: "q_aprendizado_carreira", tipo: "escala", label: "De 1 a 10, o quanto você sente que está aprendendo coisas relevantes para sua carreira?", analise: "" }
    ],
  },
  {
    numero: "03",
    titulo: "Carga e Estresse",
    intro: "Percepção sobre a relação entre demandas, tempo disponível e bem-estar.",
    legenda: "Análise de equilíbrio entre CJR e vida pessoal.",
    perguntas: [
      { id: "q_carga_trabalho", tipo: "escala", label: "De 1 a 10, o quanto sua carga de trabalho é compatível com o tempo disponível?", analise: "" },
      { id: "q_equilibrio", tipo: "texto", label: "Você sente que consegue equilibrar CJR, faculdade e vida pessoal?", analise: "" }
    ],
  },
  {
    numero: "04",
    titulo: "Engajamento",
    intro: "Avaliação do nível de motivação e participação nas atividades e eventos.",
    legenda: "Métricas de envolvimento nas atividades da EJ.",
    perguntas: [
      { id: "q_motivacao", tipo: "escala", label: "De 1 a 10, o quanto você se sente motivado nas atividades da EJ?", analise: "" },
      { id: "q_freq_eventos", tipo: "texto", label: "Com que frequência você participa dos eventos?", analise: "" },
      { id: "q_qtd_eventos", tipo: "texto", label: "Como você avalia a quantidade de eventos presenciais promovidos pela CJR?", analise: "" }
    ],
  },
  {
    numero: "05",
    titulo: "Pertencimento",
    intro: "Análise do sentimento de equipe e integração na empresa.",
    legenda: "Métricas de integração e escuta.",
    perguntas: [
      { id: "q_voz_ouvida", tipo: "escala", label: "De 1 a 10, o quanto você acredita que sua voz é ouvida?", analise: "" },
      { id: "q_pertencimento", tipo: "escala", label: "De 1 a 10, o quanto você se sente pertencente à CJR?", analise: "" }
    ],
  },
  {
    numero: "06",
    titulo: "Sugestões e Feedbacks Abertos",
    intro: "Principais pontos levantados qualitativamente pelos membros.",
    legenda: "Resumo dos feedbacks abertos da pesquisa.",
    perguntas: [] // Será preenchido 100% dinamicamente pela IA
  }
];

export const secoes = estruturaFixa;

export const pesquisaMock = {
  titulo: "Pesquisa de Satisfação de Membro",
  mes: "JULHO 2026",
  logoSrc: "/Logo_CJR.svg",
  iconeSrc: "/Foca_footer.png",
  imagemFundoSrc: "/imagem_fundo_header.png",
  secoes,
};
