// logo+tag+titulo+mes
type Props = { titulo: string; mes: string; logoSrc: string };

export function PdfHeader({ titulo, mes, logoSrc }: Props) {
  return (
    <div className="relative h-[325px] shrink-0 overflow-hidden bg-[#06152d] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "url('/foca-pattern.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "116px 68px",
        }}
      />

      <div className="relative z-10 flex items-start justify-between px-[30px] py-6">
        <span className="text-[21.71px] leading-none font-medium">Análise Geral</span>
        <img src={logoSrc} alt="Logo" className="block h-[52px] w-[72px] object-contain object-right" />
      </div>

      <div className="absolute top-[170px] left-0 z-10 w-full px-12 text-center">
        <h1 className="m-0 text-[30.86px] leading-[1.1] font-bold">{titulo}</h1>
        <p className="mt-[7px] mb-0 text-[16px] leading-none font-medium">{mes}</p>
      </div>
    </div>
  );
}
