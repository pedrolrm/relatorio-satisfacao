import { PdfContentPage } from "@/components/pdfContentPage";
import { PdfCoverPage } from "@/components/pdfCover";
import type { Pergunta, SecaoPesquisa } from "@/mocks/pesquisa.mock";
import { pesquisaMock } from "@/mocks/pesquisa.mock";

const PERGUNTAS_POR_PAGINA = 2;

function dividirPerguntas(perguntas: Pergunta[]) {
  return Array.from({ length: Math.ceil(perguntas.length / PERGUNTAS_POR_PAGINA) }, (_, indice) =>
    perguntas.slice(indice * PERGUNTAS_POR_PAGINA, (indice + 1) * PERGUNTAS_POR_PAGINA),
  );
}

export default function Home() {
  const { titulo, mes, logoSrc, iconeSrc, imagemFundoSrc, secoes } = pesquisaMock;
  const primeiraSecao = secoes[0];
  const paginasDeConteudo = secoes.flatMap((secao, indiceSecao) => {
    const perguntas = indiceSecao === 0 ? secao.perguntas.slice(1) : secao.perguntas;
    return dividirPerguntas(perguntas).map((perguntasDaPagina, indicePagina) => ({
      ...secao,
      perguntas: perguntasDaPagina,
      chave: `${secao.numero}-${indicePagina}`,
    }));
  });

  return (
    <main className="flex min-h-screen items-start gap-6 overflow-x-auto bg-[#555] p-6 max-[850px]:p-4">
      <PdfCoverPage titulo={titulo} mes={mes} logoSrc={logoSrc} iconeSrc={iconeSrc} imagemFundoSrc={imagemFundoSrc} secaoNumero={primeiraSecao.numero} secaoTitulo={primeiraSecao.titulo} secaoTexto={primeiraSecao.intro} secaoLegenda={primeiraSecao.legenda} pergunta={primeiraSecao.perguntas[0]} pagina={1} />
      {paginasDeConteudo.map(({ chave, ...secao }, indice) => (
        <PdfContentPage key={chave} titulo={titulo} mes={mes} logoSrc={logoSrc} iconeSrc={iconeSrc} pagina={indice + 2} secao={secao as SecaoPesquisa} />
      ))}
    </main>
  );
}
