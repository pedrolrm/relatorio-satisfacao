import { PdfContentPage } from "@/components/pdfContentPage";
import { PdfCoverPage } from "@/components/pdfCover";
import { pesquisaMock } from "@/mocks/pesquisa.mock";

export default function Home() {
  const { titulo, mes, logoSrc, iconeSrc, imagemFundoSrc, secoes } = pesquisaMock;
  const primeiraSecao = secoes[0];

  return (
    <main className="flex min-h-screen items-start gap-6 overflow-x-auto bg-[#555] p-6 max-[850px]:p-4">
      <PdfCoverPage
        titulo={titulo}
        mes={mes}
        logoSrc={logoSrc}
        iconeSrc={iconeSrc}
        imagemFundoSrc={imagemFundoSrc}
        secaoNumero={primeiraSecao.numero}
        secaoTitulo={primeiraSecao.titulo}
        secaoTexto={primeiraSecao.intro}
        secaoLegenda={primeiraSecao.legenda}
        pagina={1}
      />

      {secoes.slice(1).map((secao, indice) => (
        <PdfContentPage
          key={secao.numero}
          titulo={titulo}
          mes={mes}
          logoSrc={logoSrc}
          iconeSrc={iconeSrc}
          pagina={indice + 2}
          secao={secao}
        />
      ))}
    </main>
  );
}
