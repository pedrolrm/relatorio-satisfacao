// pagina 2+
import type { SecaoPesquisa } from "@/mocks/pesquisa.mock";
import { PdfFooter } from "./pdfFooter";
import { PdfHeader } from "./pdfHeader";
import { PdfSection } from "./pdfSection";

type Props = {
  titulo: string;
  mes: string;
  logoSrc: string;
  iconeSrc: string;
  pagina: number;
  secao: SecaoPesquisa & { showIntro?: boolean };
  rawData?: any[];
};

export function PdfContentPage({
  titulo,
  mes,
  logoSrc,
  iconeSrc,
  pagina,
  secao,
  rawData,
}: Props) {
  return (
    <div data-pdf-page className="relative flex h-[1123px] w-[794px] shrink-0 flex-col bg-white text-[#061a35] shadow-[0_2px_14px_rgb(0_0_0_/_24%)] max-[850px]:w-full max-[850px]:min-w-[680px]">
      <PdfHeader titulo={titulo} mes={mes} logoSrc={logoSrc} />
      <PdfSection {...secao} rawData={rawData} showIntro={secao.showIntro} />
      <PdfFooter pagina={pagina} iconeSrc={iconeSrc} />
    </div>
  );
}
