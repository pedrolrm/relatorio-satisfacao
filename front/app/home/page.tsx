"use client";

import { useEffect, useState } from "react";
import { PdfContentPage } from "@/components/pdfContentPage";
import { PdfCoverPage } from "@/components/pdfCover";
import type { Pergunta, SecaoPesquisa } from "@/mocks/pesquisa.mock";
import { pesquisaMock } from "@/mocks/pesquisa.mock";

const PERGUNTAS_POR_PAGINA = 2;

function dividirPerguntas(perguntas: Pergunta[]) {
  const paginas: Pergunta[][] = [];
  let paginaAtual: Pergunta[] = [];
  let pesoAtual = 0;

  for (const p of perguntas) {
    let peso = 1.0;
    const needsChart = 
      p.label.startsWith("De 1 a 10") || 
      ["Você sente que consegue equilibrar CJR, faculdade e vida pessoal?", 
       "Com que frequência você participa dos eventos?", 
       "Como você avalia a quantidade de eventos presenciais promovidos pela CJR?", 
       "Você já pensou em sair da CJR no último mês?"].includes(p.label);
    
    if (needsChart) peso += 1.0;

    let totalCitacoes = 0;
    if (p.citacao && p.citacao.length > 5) totalCitacoes += 1;
    if (p.citacoes && Array.isArray(p.citacoes)) {
      totalCitacoes += p.citacoes.length;
    }

    if (totalCitacoes > 0) {
      peso += Math.ceil(totalCitacoes / 2) * 0.6;
    }

    // Se bater o limite de peso ou já tiver 2 perguntas, quebra a página
    if ((paginaAtual.length >= 2) || (pesoAtual + peso > 4.1 && paginaAtual.length > 0)) {
      paginas.push(paginaAtual);
      paginaAtual = [p];
      pesoAtual = peso;
    } else {
      paginaAtual.push(p);
      pesoAtual += peso;
    }
  }

  if (paginaAtual.length > 0) {
    paginas.push(paginaAtual);
  }

  return paginas;
}

export default function Home() {
  const { titulo, mes, logoSrc, iconeSrc, imagemFundoSrc } = pesquisaMock;
  const [secoes, setSecoes] = useState<SecaoPesquisa[]>(pesquisaMock.secoes);
  const [rawData, setRawData] = useState<any[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const aiData = localStorage.getItem("ai_report_data");
    const surveyData = localStorage.getItem("raw_survey_data");
    
    if (surveyData) {
      try {
        setRawData(JSON.parse(surveyData));
      } catch (e) {
        console.error("Erro ao carregar raw_survey_data");
      }
    }

    if (aiData) {
      try {
        const parsed = JSON.parse(aiData);
        if (parsed.secoes) {
          // Vamos fazer o merge da resposta da IA na estrutura FIXA do front
          const mergedSecoes = pesquisaMock.secoes.map(secaoFixa => {
            const normalize = (s: string) => (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, '');
            const aiSecao = parsed.secoes.find((s: any) => 
              (s.numero && parseInt(s.numero, 10) === parseInt(secaoFixa.numero, 10)) || 
              (s.titulo && normalize(s.titulo) === normalize(secaoFixa.titulo))
            );
            
            // Se for a seção 06 (Sugestões), as perguntas vêm inteiramente da IA
            if (secaoFixa.numero === "06") {
              return {
                ...secaoFixa,
                perguntas: aiSecao ? aiSecao.perguntas : []
              };
            }

            // Para as outras seções, mantemos a estrutura fixa e só injetamos a `analise`
            const perguntasAtualizadas = secaoFixa.perguntas.map(perguntaFixa => {
              let analise = "Análise não gerada.";
              let citacao = undefined;
              let citacao_autor = undefined;
              let citacoes = undefined;
              
              if (aiSecao && aiSecao.perguntas) {
                const aiPergunta = aiSecao.perguntas.find((p: any) => {
                  if (p.id && perguntaFixa.id && p.id === perguntaFixa.id) return true;
                  return normalize(p.label) === normalize(perguntaFixa.label);
                });
                if (aiPergunta && aiPergunta.analise) {
                  analise = aiPergunta.analise;
                  citacao = aiPergunta.citacao;
                  citacao_autor = aiPergunta.citacao_autor;
                  citacoes = aiPergunta.citacoes;
                }
              }

              return {
                ...perguntaFixa,
                analise,
                citacao,
                citacao_autor,
                citacoes
              };
            });

            return {
              ...secaoFixa,
              perguntas: perguntasAtualizadas
            };
          });
          
          setSecoes(mergedSecoes as SecaoPesquisa[]);
        }
      } catch (e) {
        console.error("Erro ao ler JSON do localStorage", e);
      }
    }
    setCarregando(false);
  }, []);

  if (carregando) return <div className="p-8 text-white">Carregando relatório...</div>;

  const primeiraSecao = secoes[0];
  if (!primeiraSecao) return <div className="p-8 text-white">Nenhuma seção encontrada.</div>;

  const paginasDeConteudo = secoes.flatMap((secao, indiceSecao) => {
    const perguntas = indiceSecao === 0 ? secao.perguntas.slice(1) : secao.perguntas;
    return dividirPerguntas(perguntas).map((perguntasDaPagina, indicePagina) => ({
      ...secao,
      perguntas: perguntasDaPagina,
      showIntro: indiceSecao > 0 && indicePagina === 0,
      chave: `${secao.numero}-${indicePagina}`,
    }));
  });

  // Usamos as propriedades `rawData` para as páginas
  return (
    <main className="flex min-h-screen items-start gap-6 overflow-x-auto bg-[#555] p-6 max-[850px]:p-4">
      <PdfCoverPage titulo={titulo} mes={mes} logoSrc={logoSrc} iconeSrc={iconeSrc} imagemFundoSrc={imagemFundoSrc} secaoNumero={primeiraSecao.numero} secaoTitulo={primeiraSecao.titulo} secaoTexto={primeiraSecao.intro} secaoLegenda={primeiraSecao.legenda} pergunta={primeiraSecao.perguntas[0]} pagina={1} rawData={rawData} />
      {paginasDeConteudo.map(({ chave, ...secao }, indice) => (
        <PdfContentPage key={chave} titulo={titulo} mes={mes} logoSrc={logoSrc} iconeSrc={iconeSrc} pagina={indice + 2} secao={secao as SecaoPesquisa} rawData={rawData} />
      ))}
    </main>
  );
}
