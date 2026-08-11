import type { SecaoPesquisa } from "@/mocks/pesquisa.mock";

export function PdfSection({ numero, titulo, intro, perguntas }: SecaoPesquisa) {
  return (
    <section className="flex-1 px-[42px] pt-[34px] pb-[34px]">
      <h2 className="mb-5 text-[37.71px] leading-none font-medium text-[#061c38]">
        {numero} | {titulo}
      </h2>
      <p className="mt-[-8px] mb-7 max-w-[515px] text-[16px] leading-none font-medium text-[#111]">
        {intro}
      </p>

      {perguntas.map((pergunta) => (
        <article key={pergunta.label} className="mt-[25px]">
          <h3 className="mb-[14px] text-[20px] leading-none font-semibold text-[#111]">
            Pergunta analisada: <span className="font-normal">{pergunta.label}</span>
          </h3>
          <div className="grid grid-cols-[minmax(0,1fr)_225px] items-center gap-[25px]">
            <p className="m-0 text-[16px] leading-none font-medium text-[#111]">
              {pergunta.analise}
            </p>
            <div
              className="h-[136px] bg-[#ddd]"
              aria-label={`Espaço reservado para o gráfico da pergunta de tipo ${pergunta.tipo}`}
            />
          </div>
        </article>
      ))}
    </section>
  );
}
