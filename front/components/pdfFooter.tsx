//  icone+numero da pagina
type Props = {
  pagina: number;
  iconeSrc: string;
  capa?: boolean;
};

export function PdfFooter({ pagina, iconeSrc, capa = false }: Props) {
  const posicionamentoCapa = capa ? "absolute right-0 bottom-0 left-0" : "";

  return (
    <div
      className={`flex items-end justify-end gap-2 px-[30px] pb-5 text-[17px] text-[#082042] ${posicionamentoCapa}`}
    >
      <span className="">{pagina}</span>
      <div className="relative">
        <img src={iconeSrc} alt="" className="h-[42px] w-[35px] object-contain" />
        
      </div>
      
    </div>
  );
}
