import { pesquisaMock } from "@/mocks/pesquisa.mock";
import { PdfCoverPage } from "@/components/pdfCover";
import { PdfContentPage } from "@/components/pdfContentPage";


export default function Home() {
    const { titulo, mes, logoSrc, iconeSrc, imagemFundoSrc, secoes } = pesquisaMock;
  return (
    <main className="pdf-preview">
      {/* página de capa */}
      <PdfCoverPage
        titulo={titulo}
        mes={mes}
        logoSrc={logoSrc}
        iconeSrc={iconeSrc}
        imagemFundoSrc={imagemFundoSrc}
        secaoNumero={secoes[0].numero}
        secaoTitulo={secoes[0].titulo}
        secaoTexto={secoes[0].intro}
        secaoLegenda={secoes[0].legenda}
        pagina={1}
      />

      {/* páginas de conteúdo */}
      {secoes.slice(1).map((secao, i) => (
        <PdfContentPage
          key={i}
          titulo={titulo}
          mes={mes}
          logoSrc={logoSrc}
          iconeSrc={iconeSrc}
          pagina={i + 2}
          secao={secao}
        />
      ))}
    </main>
    )
}
