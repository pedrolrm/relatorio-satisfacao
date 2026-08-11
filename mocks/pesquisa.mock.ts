// src/mocks/pesquisa.mock.ts
export const pesquisaMock = {
  titulo: "Pesquisa de Satisfação de Membro",
  mes: "JULHO 2026",
  secoes: [
    {
      numero: "01",
      titulo: "Satisfação",
      perguntas: [
        {
          label: "De 1 a 10, o quanto você sente que está satisfeito?",
          resposta: "Lorem ipsum dolor sit amet, consectetur adipiscing elit..."
        }
      ]
    },
    {
      numero: "02",
      titulo: "Crescimento Profissional",
      perguntas: [
        {
          label: "De 1 a 10, o quanto você sente que está desenvolvendo habilidades de liderança?",
          resposta: "Lorem ipsum dolor sit amet..."
        },
        {
          label: "De 1 a 10, o quanto você sente que está desenvolvendo habilidades de gestão?",
          resposta: "Lorem ipsum dolor sit amet..."
        }
      ]
    },
    {
      numero: "03",
      titulo: "Carga e Estresse",
      perguntas: [
        {
          label: "De 1 a 10, o quanto sua carga é compatível com o tempo disponível?",
          resposta: "Lorem ipsum dolor sit amet..."
        }
      ]
    }
  ]
}