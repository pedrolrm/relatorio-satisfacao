"use client";

import { useEffect, useState } from "react";
import { PdfContentPage } from "@/components/pdfContentPage";
import { PdfCoverPage } from "@/components/pdfCover";
import type { Pergunta, SecaoPesquisa } from "@/mocks/pesquisa.mock";
import { pesquisaMock } from "@/mocks/pesquisa.mock";

type PerguntaPaginada = Pergunta & {
  hideAnalise?: boolean;
  hideChart?: boolean;
};

type CitacaoItem = { texto: string; autor: string };

const ALTURA_MAX_PAGINA = 590;
const ALTURA_MAX_PAGINA_COM_INTRO = 545;
const GAP_ENTRE_PERGUNTAS = 24;

function precisaGrafico(label: string) {
  return (
    label.startsWith("De 1 a 10") ||
    [
      "Você sente que consegue equilibrar CJR, faculdade e vida pessoal?",
      "Com que frequência você participa dos eventos?",
      "Como você avalia a quantidade de eventos presenciais promovidos pela CJR?",
      "Você já pensou em sair da CJR no último mês?",
    ].includes(label)
  );
}

function extrairCitacoes(p: Pergunta): CitacaoItem[] {
  const citacoes: CitacaoItem[] = [];
  const valida = (texto?: string) =>
    Boolean(
      texto &&
        texto.length > 5 &&
        !texto.toLowerCase().includes("não houver") &&
        !texto.toLowerCase().includes("não há")
    );

  if (valida(p.citacao)) {
    citacoes.push({ texto: p.citacao!, autor: p.citacao_autor || "" });
  }
  if (p.citacoes && Array.isArray(p.citacoes)) {
    p.citacoes.forEach((c) => {
      if (valida(c.texto)) {
        citacoes.push({ texto: c.texto, autor: c.autor || "" });
      }
    });
  }
  return citacoes;
}

function estimarAlturaTituloEAnalise(p: Pergunta, hideAnalise: boolean) {
  const tituloTexto = `Pergunta analisada: ${p.label || ""}`;
  const linhasTitulo = Math.max(1, Math.ceil(tituloTexto.length / 60));
  let altura = linhasTitulo * 24 + 8; // leading-snug + mb-[8px]

  if (!hideAnalise && p.analise) {
    const linhasAnalise = Math.max(1, Math.ceil(p.analise.length / 80));
    altura += linhasAnalise * 22 + 8; // leading-relaxed + margem
  }
  return altura;
}

function estimarAlturaCitacaoCard(cit: CitacaoItem, larguraUnica: boolean) {
  const charsPorLinha = larguraUnica ? 92 : 44;
  const linhas = Math.max(1, Math.ceil((cit.texto.length + 2) / charsPorLinha));
  const alturaTexto = linhas * 18;
  const alturaAutor = cit.autor ? 20 : 0;
  return alturaTexto + alturaAutor + 28; // p-3 (24) + gap
}

function estimarAlturaBlocoCitacoes(citacoes: CitacaoItem[]) {
  if (citacoes.length === 0) return 0;
  if (citacoes.length === 1) {
    return 8 + estimarAlturaCitacaoCard(citacoes[0], true);
  }
  let altura = 8; // mt-2
  for (let i = 0; i < citacoes.length; i += 2) {
    const esq = estimarAlturaCitacaoCard(citacoes[i], false);
    const dir = i + 1 < citacoes.length ? estimarAlturaCitacaoCard(citacoes[i + 1], false) : 0;
    altura += Math.max(esq, dir) + (i > 0 ? 12 : 0); // gap-3
  }
  return altura;
}

function estimarAlturaPergunta(p: PerguntaPaginada) {
  const citacoes = extrairCitacoes(p);
  const needsChart = precisaGrafico(p.label);
  let altura = estimarAlturaTituloEAnalise(p, Boolean(p.hideAnalise));
  altura += estimarAlturaBlocoCitacoes(citacoes);
  if (needsChart && !p.hideChart) {
    altura += 210;
  }
  return altura;
}

function dividirPerguntaComCitacoes(
  p: Pergunta,
  citacoes: CitacaoItem[],
  alturaMaxPrimeiraPagina: number
): PerguntaPaginada[] {
  const partes: PerguntaPaginada[] = [];
  const needsChart = precisaGrafico(p.label);
  let restante = [...citacoes];
  let ehPrimeiraParte = true;

  while (restante.length > 0) {
    const alturaMax = ehPrimeiraParte ? alturaMaxPrimeiraPagina : ALTURA_MAX_PAGINA;
    const alturaBase = estimarAlturaTituloEAnalise(p, !ehPrimeiraParte);
    const espacoParaCitacoes = Math.max(120, alturaMax - alturaBase - (needsChart ? 210 : 0));

    // Se só sobrou 1 citação, ela ocupa largura total
    if (restante.length === 1) {
      partes.push({
        ...p,
        citacao: undefined,
        citacao_autor: undefined,
        citacoes: [restante[0]],
        hideAnalise: !ehPrimeiraParte,
        hideChart: false,
      });
      restante = [];
      break;
    }

    const chunk: CitacaoItem[] = [];
    let alturaUsada = 8; // mt-2

    for (let i = 0; i < restante.length; i += 2) {
      const par = restante.slice(i, i + 2);
      const alturaLinha = Math.max(
        ...par.map((c) => estimarAlturaCitacaoCard(c, false))
      ) + (chunk.length > 0 ? 12 : 0);

      if (chunk.length > 0 && alturaUsada + alturaLinha > espacoParaCitacoes) {
        break;
      }

      chunk.push(...par);
      alturaUsada += alturaLinha;
    }

    // Garantia contra loop infinito caso uma única linha exceda o espaço
    if (chunk.length === 0) {
      chunk.push(restante[0]);
    }

    restante = restante.slice(chunk.length);
    const ehUltimaParte = restante.length === 0;

    partes.push({
      ...p,
      citacao: undefined,
      citacao_autor: undefined,
      citacoes: chunk,
      hideAnalise: !ehPrimeiraParte,
      hideChart: needsChart && !ehUltimaParte,
    });

    ehPrimeiraParte = false;
  }

  return partes;
}

function dividirPerguntas(perguntas: Pergunta[], temIntro: boolean): PerguntaPaginada[][] {
  const paginas: PerguntaPaginada[][] = [];
  let paginaAtual: PerguntaPaginada[] = [];
  let alturaAtual = 0;

  const alturaMaximaAtual = () =>
    temIntro && paginas.length === 0 ? ALTURA_MAX_PAGINA_COM_INTRO : ALTURA_MAX_PAGINA;

  for (const p of perguntas) {
    const alturaPergunta = estimarAlturaPergunta(p);
    const alturaMax = alturaMaximaAtual();

    // Se a pergunta sozinha excede a altura da página e possui citações, duplica a página dividindo as citações
    const citacoes = extrairCitacoes(p);
    if (alturaPergunta > alturaMax && citacoes.length > 1) {
      if (paginaAtual.length > 0) {
        paginas.push(paginaAtual);
        paginaAtual = [];
        alturaAtual = 0;
      }
      if (alturaPergunta > alturaMaximaAtual()) {
        const partes = dividirPerguntaComCitacoes(p, citacoes, alturaMaximaAtual());
        for (const parte of partes) {
          paginas.push([parte]);
        }
        continue;
      }
    }

    const alturaComGap = paginaAtual.length > 0 ? alturaPergunta + GAP_ENTRE_PERGUNTAS : alturaPergunta;

    if (paginaAtual.length >= 2 || (alturaAtual + alturaComGap > alturaMax && paginaAtual.length > 0)) {
      paginas.push(paginaAtual);
      paginaAtual = [p];
      alturaAtual = alturaPergunta;
    } else {
      paginaAtual.push(p);
      alturaAtual += alturaComGap;
    }
  }

  if (paginaAtual.length > 0) {
    paginas.push(paginaAtual);
  }

  return paginas;
}

function sanitizarParteNome(valor: string, fallback: string) {
  const limpo = (valor || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .replace(/\s+/g, "_")
    .replace(/[^a-zA-Z0-9_-]/g, "");
  return limpo || fallback;
}

function montarNomePdf(nucleo: string, mes: string, ano: string) {
  const nucleoParte = sanitizarParteNome(nucleo, "Todos");
  const mesParte = sanitizarParteNome(mes, "mes").toLowerCase();
  const anoParte = ano ? sanitizarParteNome(ano, "") : "";
  return anoParte
    ? `analise_${nucleoParte}_${mesParte}_${anoParte}.pdf`
    : `analise_${nucleoParte}_${mesParte}.pdf`;
}

export default function Home() {
  const { titulo, mes: mesPadrao, logoSrc, iconeSrc, imagemFundoSrc } = pesquisaMock;
  const [secoes, setSecoes] = useState<SecaoPesquisa[]>(pesquisaMock.secoes);
  const [rawData, setRawData] = useState<any[]>([]);
  const [nucleoRelatorio, setNucleoRelatorio] = useState("Todos");
  const [mesRelatorio, setMesRelatorio] = useState("");
  const [anoRelatorio, setAnoRelatorio] = useState("");
  const [headerImageRelatorio, setHeaderImageRelatorio] = useState("");
  const [baixandoPdf, setBaixandoPdf] = useState(false);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const aiData = localStorage.getItem("ai_report_data");
    const surveyData = localStorage.getItem("raw_survey_data");
    const savedNucleo = localStorage.getItem("report_nucleo");
    const savedMes = localStorage.getItem("report_mes");
    const savedAno = localStorage.getItem("report_ano");
    const savedHeaderImage = localStorage.getItem("report_header_image");

    if (savedNucleo) setNucleoRelatorio(savedNucleo);
    if (savedMes) setMesRelatorio(savedMes);
    if (savedAno) setAnoRelatorio(savedAno);
    if (savedHeaderImage) setHeaderImageRelatorio(savedHeaderImage);
    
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
    const temIntro = indiceSecao > 0;
    return dividirPerguntas(perguntas, temIntro).map((perguntasDaPagina, indicePagina) => ({
      ...secao,
      perguntas: perguntasDaPagina,
      showIntro: temIntro && indicePagina === 0,
      chave: `${secao.numero}-${indicePagina}`,
    }));
  });

  const mesExibicao = [mesRelatorio, anoRelatorio].filter(Boolean).join(" ").trim().toUpperCase() || mesPadrao;
  const nomeArquivoPdf = montarNomePdf(nucleoRelatorio, mesRelatorio || mesPadrao, anoRelatorio);

  const baixarPdf = async () => {
    setBaixandoPdf(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
      const localStorageData: Record<string, string> = {};
      for (const chave of [
        "ai_report_data",
        "raw_survey_data",
        "report_nucleo",
        "report_mes",
        "report_ano",
        "report_header_image",
      ]) {
        const valor = localStorage.getItem(chave);
        if (valor !== null) localStorageData[chave] = valor;
      }

      const response = await fetch(`${apiUrl}/pdf/gerar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          filename: nomeArquivoPdf,
          localStorageData,
        }),
      });

      if (!response.ok) {
        throw new Error(`Erro ao gerar PDF (${response.status})`);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = nomeArquivoPdf;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (e: any) {
      alert(
        "Não foi possível baixar o PDF. Verifique se o backend está rodando na porta 3001.\n\nDetalhe: " +
          (e?.message || e)
      );
    } finally {
      setBaixandoPdf(false);
    }
  };

  // Usamos as propriedades `rawData` para as páginas
  return (
    <main className="flex min-h-screen items-start gap-6 overflow-x-auto bg-[#555] p-6 max-[850px]:p-4">
      <div data-no-pdf className="fixed right-6 bottom-6 z-50">
        <button
          onClick={baixarPdf}
          disabled={baixandoPdf}
          className="cursor-pointer rounded-lg bg-[#06152d] px-5 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#17375e] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {baixandoPdf ? "Gerando PDF..." : `Baixar PDF (${nomeArquivoPdf})`}
        </button>
      </div>
      <PdfCoverPage titulo={titulo} mes={mesExibicao} logoSrc={logoSrc} iconeSrc={iconeSrc} imagemFundoSrc={headerImageRelatorio || imagemFundoSrc} secaoNumero={primeiraSecao.numero} secaoTitulo={primeiraSecao.titulo} secaoTexto={primeiraSecao.intro} secaoLegenda={primeiraSecao.legenda} pergunta={primeiraSecao.perguntas[0]} pagina={1} rawData={rawData} />
      {paginasDeConteudo.map(({ chave, ...secao }, indice) => (
        <PdfContentPage key={chave} titulo={titulo} mes={mesExibicao} logoSrc={logoSrc} iconeSrc={iconeSrc} pagina={indice + 2} secao={secao as SecaoPesquisa} rawData={rawData} />
      ))}
    </main>
  );
}
