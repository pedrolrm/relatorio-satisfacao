// logo+tag+titulo+mes
type Props = { titulo: string; mes: string; logoSrc: string };

export function PdfHeader({ titulo, mes, logoSrc }: Props) {
  return (
    <div className="grid h-32 grid-cols-[1fr_1.75fr_1fr] items-center bg-[#06152d] px-[30px] text-white">
      <span className="text-[21.71px] leading-none font-medium">Análise Geral</span>
      <div className="px-4 text-center">
        <h1 className="m-0 text-[30.86px] leading-[1.1] font-bold">{titulo}</h1>
        <p className="mt-[7px] mb-0 text-[16px] leading-none font-medium">{mes}</p>
      </div>
      <img src={logoSrc} alt="Logo" className="block h-[52px] w-[72px] justify-self-end object-contain object-right" />
    </div>
  );
}
