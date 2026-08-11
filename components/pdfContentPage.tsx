// pagina 2 em diante

import { PdfHeader } from "./pdfHeader"
import { PdfFooter } from "./pdfFooter"
import { PdfSection } from "./pdfSection"

type Props = {
  titulo: string
  mes: string
  logoSrc: string
  iconeSrc: string
  pagina: number
  secao: {
    numero: string
    titulo: string
    intro: string
    perguntas: { label: string; analise: string }[]
  }
}

export function PdfContentPage({ titulo, mes, logoSrc, iconeSrc, pagina, secao }: Props) {
  return (
    <div className="pdf-page pdf-content">
      <PdfHeader titulo={titulo} mes={mes} logoSrc={logoSrc} />
      <PdfSection {...secao} />
      <PdfFooter pagina={pagina} iconeSrc={iconeSrc} />
    </div>
  )
}