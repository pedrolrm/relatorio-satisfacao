import { pesquisaMock } from "@/mocks/pesquisa.mock";
import PdfCoverPage from "@/components/pdfCover";
import PdfContentPage from "@/components/pdfContentPage";
import { secoes } from "@/mocks/pesquisa.mock";


export default function Home() {
    const {titulo, mes, logoSrc, iconeSrc, imagemFundoSrc, secaoNumero, secaoTitulo, secaoTexto, secaoLegenda} = pesquisaMock
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", padding: "20px", background: "#555" }}>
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
    </div>
    )
}