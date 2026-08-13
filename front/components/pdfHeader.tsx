// logo+tag+titulo+mes
type Props = { titulo: string; mes: string; logoSrc: string };

export function PdfHeader({ titulo, mes, logoSrc }: Props) {
  return (
    <div className="bg-[#06152d] px-[30px] text-white">
      <div className="flex items-start justify-between pt-[15px] pb-[10px]" >
        <span className="text-[21.71px] leading-none font-medium mt-4">Análise Geral</span>
        <img src={logoSrc} alt="Logo" className="block h-[52px] w-[72px] justify-self-end object-contain object-right" />

      </div>
      
      <div className="pb-[15px] justify-items-center">
        <h1 className="m-0 text-[30.86px] leading-[1.1] font-bold">{titulo}</h1>
        <p className="mt-[7px] mb-0 text-[16px] leading-none font-medium">{mes}</p>
      </div>
      
    </div>
  );
}
