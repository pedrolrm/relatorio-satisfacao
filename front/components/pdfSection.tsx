import type { Pergunta, SecaoPesquisa } from "@/mocks/pesquisa.mock";
import { PdfChart } from "./pdfChart";

type SecaoProps = SecaoPesquisa & { rawData?: any[], showIntro?: boolean };

export function PdfQuestion({
  pergunta,
  rawData,
}: {
  pergunta: Pergunta & { graficoSrc?: string; hideAnalise?: boolean; hideChart?: boolean };
  rawData?: any[];
}) {
  const needsChart = 
    pergunta.label.startsWith("De 1 a 10") || 
    ["Você sente que consegue equilibrar CJR, faculdade e vida pessoal?", 
     "Com que frequência você participa dos eventos?", 
     "Como você avalia a quantidade de eventos presenciais promovidos pela CJR?", 
     "Você já pensou em sair da CJR no último mês?"].includes(pergunta.label);

  const citacoesParaRenderizar: {texto: string, autor?: string}[] = [];
  if (pergunta.citacao && pergunta.citacao.length > 5 && !pergunta.citacao.toLowerCase().includes("não houver") && !pergunta.citacao.toLowerCase().includes("não há")) {
    citacoesParaRenderizar.push({ texto: pergunta.citacao, autor: pergunta.citacao_autor });
  }
  if (pergunta.citacoes && Array.isArray(pergunta.citacoes)) {
    pergunta.citacoes.forEach(c => {
      if (c.texto && c.texto.length > 5 && !c.texto.toLowerCase().includes("não houver") && !c.texto.toLowerCase().includes("não há")) {
        citacoesParaRenderizar.push(c);
      }
    });
  }

  if (!needsChart) {
    return (
      <article className="flex flex-col shrink-0">
        <h3 className="mb-[8px] text-[17px] leading-snug font-semibold text-[#111]">
          Pergunta analisada: <span className="font-normal">{pergunta.label}</span>
        </h3>
        {!pergunta.hideAnalise && pergunta.analise && (
          <p className="m-0 text-[13.5px] leading-relaxed font-medium text-[#111]">{pergunta.analise}</p>
        )}
        {citacoesParaRenderizar.length > 0 && (
          <div className={`grid gap-3 ${!pergunta.hideAnalise ? 'mt-2' : 'mt-1'} ${citacoesParaRenderizar.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
            {citacoesParaRenderizar.map((cit, idx) => (
              <blockquote key={idx} className="border-l-4 border-[#004b96] bg-[#f8fafc] p-3 rounded-r-md flex flex-col gap-1 justify-between">
                <span className="text-[12px] italic text-[#333]">"{cit.texto}"</span>
                {cit.autor && (
                  <span className="text-[11px] font-semibold text-[#004b96] self-end mt-1">
                    — {cit.autor}
                  </span>
                )}
              </blockquote>
            ))}
          </div>
        )}
      </article>
    );
  }

  return (
    <article className="flex flex-col shrink-0">
      <h3 className="mb-[8px] text-[17px] leading-snug font-semibold text-[#111]">
        Pergunta analisada: <span className="font-normal">{pergunta.label}</span>
      </h3>
      <div className="flex flex-col gap-[8px]">
        {!pergunta.hideAnalise && pergunta.analise && (
          <p className="m-0 text-[13.5px] leading-relaxed font-medium text-[#111]">{pergunta.analise}</p>
        )}
        {citacoesParaRenderizar.length > 0 && (
          <div className={`grid gap-3 mt-1 ${citacoesParaRenderizar.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
            {citacoesParaRenderizar.map((cit, idx) => (
              <blockquote key={idx} className="border-l-4 border-[#004b96] bg-[#f8fafc] p-3 rounded-r-md flex flex-col gap-1 justify-between">
                <span className="text-[12px] italic text-[#333]">"{cit.texto}"</span>
                {cit.autor && (
                  <span className="text-[11px] font-semibold text-[#004b96] self-end mt-1">
                    — {cit.autor}
                  </span>
                )}
              </blockquote>
            ))}
          </div>
        )}
        {!pergunta.hideChart && <PdfChart label={pergunta.label} data={rawData || []} />}
      </div>
    </article>
  );
}

export function PdfSection({ numero, titulo, intro, perguntas, rawData, showIntro = true }: SecaoProps) {
  return (
    <section className="flex-1 flex flex-col px-[42px] pt-[34px] pb-[34px] overflow-hidden">
      <div className="shrink-0">
        <h2 className="mb-4 text-[34px] leading-none font-medium text-[#061c38]">{numero} | {titulo}</h2>
        {showIntro && <p className="mt-[-8px] mb-6 max-w-[515px] text-[15px] leading-none font-medium text-[#111]">{intro}</p>}
      </div>
      
      <div className="flex-1 flex flex-col justify-start gap-[24px]">
        {perguntas.map((pergunta, idx) => (
          <PdfQuestion key={`${pergunta.id || 'q'}-${idx}`} pergunta={pergunta} rawData={rawData} />
        ))}
      </div>
    </section>
  );
}
