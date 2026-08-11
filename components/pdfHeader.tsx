// logo + tag+ titulo+ mês
type Props = {
  titulo: string
  mes: string
  logoSrc: string
}

export function PdfHeader({ titulo, mes, logoSrc }: Props) {
  return (
    <div className="pdf-header">
      <span className="pdf-tag">Análise Geral</span>
      <div className="pdf-header-center">
        <h1>{titulo}</h1>
        <p>{mes}</p>
      </div>
      <img src={logoSrc} alt="Logo" className="pdf-logo" />
    </div>
  )
}