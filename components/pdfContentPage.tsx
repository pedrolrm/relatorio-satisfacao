// pagina 2 em diante

import { PdfHeader } from "./pdfHeader"
import { PdfFooter } from "./pdfFooter"
import { PdfSection } from "./pdfSection"
import type { SecaoPesquisa } from "@/mocks/pesquisa.mock"

type Props = {
  titulo: string
  mes: string
  logoSrc: string
  iconeSrc: string
  pagina: number
  secao: SecaoPesquisa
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
