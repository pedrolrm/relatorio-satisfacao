// Pagina 1 (capa com foto)
import { PdfFooter } from "./pdfFooter";
import { PdfQuestion } from "./pdfSection";
import type { Pergunta } from "@/mocks/pesquisa.mock";

type Props = {
  titulo: string;
  mes: string;
  logoSrc: string;
  iconeSrc: string;
  imagemFundoSrc: string;
  secaoNumero: string;
  secaoTitulo: string;
  secaoTexto: string;
  secaoLegenda: string;
  pagina: number;
  pergunta?: Pergunta;
  rawData?: any[];
};

export function PdfCoverPage({
  titulo,
  mes,
  logoSrc,
  iconeSrc,
  imagemFundoSrc,
  secaoNumero,
  secaoTitulo,
  secaoTexto,
  secaoLegenda,
  pagina,
  pergunta,
  rawData,
}: Props) {
  return (
    <div data-pdf-page className="relative h-[1123px] w-[794px] shrink-0 overflow-hidden bg-white text-[#061a35] shadow-[0_2px_14px_rgb(0_0_0_/_24%)] max-[850px]:w-full max-[850px]:min-w-[680px]">
      <div className="absolute top-0 left-0 z-20 flex h-[115px] w-full items-start justify-between bg-gradient-to-b from-[rgb(2_18_40_/_72%)] to-transparent px-[30px] py-6">
        <span className="text-[21.71px] leading-none font-medium text-white">
          Análise Geral
        </span>
        <img src={logoSrc} alt="Logo" className="block h-[52px] w-[72px] object-contain object-right" />
      </div>

      <div className="relative h-[325px] bg-[#17375e] bg-cover bg-center blur-[1px]" style={{ backgroundImage: `url(${imagemFundoSrc})` }}>
        <div className="absolute inset-0 bg-[rgb(5_23_47_/_32%)]" />
      </div>

      <div className="absolute top-[170px] left-0 z-20 w-full px-12 text-center text-white">
        <h1 className="m-0 text-[30.86px] leading-[1.1] font-bold">{titulo}</h1>
        <p className="mt-[7px] mb-0 text-[16px] leading-none font-medium">{mes}</p>
      </div>

      <div className="px-[42px] pt-[34px] pb-[90px]">
        <h2 className="mb-4 text-[34px] leading-none font-medium text-[#061c38]">
          {secaoNumero} | {secaoTitulo}
        </h2>
        <p className="mx-auto my-0 block max-w-[610px] text-[16px] leading-none font-medium text-[#111]">
          {secaoTexto}
        </p>
        <small className="mx-auto mt-[18px] block max-w-[610px] text-center text-[16px] leading-none font-medium text-[#111]">
          {secaoLegenda}
        </small>
        {pergunta && <PdfQuestion pergunta={pergunta} rawData={rawData} />}
      </div>

      <PdfFooter pagina={pagina} iconeSrc={iconeSrc} capa />
    </div>
  );
}
