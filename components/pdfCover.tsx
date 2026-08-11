// Pagina 1 (capa com a foto da cjr)
import { PdfFooter } from "./pdfFooter"

type Props = {
  titulo: string
  mes: string
  logoSrc: string
  iconeSrc: string
  imagemFundoSrc: string
  secaoNumero: string
  secaoTitulo: string
  secaoTexto: string
  secaoLegenda: string
  pagina: number
}

export function PdfCoverPage({
  titulo, mes, logoSrc, iconeSrc,
  imagemFundoSrc, secaoNumero, secaoTitulo,
  secaoTexto, secaoLegenda, pagina
}: Props) {
  return (
    <div className="pdf-page pdf-cover">
      {/* topo */}
      <div className="cover-top">
        <span className="pdf-tag">Análise Geral</span>
        <img src={logoSrc} alt="Logo" className="pdf-logo" />
      </div>

      {/* imagem de fundo */}
      <div
        className="cover-image"
        style={{ backgroundImage: `url(${imagemFundoSrc})` }}
      />

      {/* título sobre a imagem */}
      <div className="cover-title">
        <h1>{titulo}</h1>
        <p>{mes}</p>
      </div>

      {/* seção */}
      <div className="cover-section">
        <h2>{secaoNumero} | {secaoTitulo}</h2>
        <p>{secaoTexto}</p>
        <small>{secaoLegenda}</small>
      </div>

      <PdfFooter pagina={pagina} iconeSrc={iconeSrc} />
    </div>
  )
}