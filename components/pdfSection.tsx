import type { SecaoPesquisa } from "@/mocks/pesquisa.mock";

type Props = SecaoPesquisa;

export function PdfSection({ numero, titulo, intro, perguntas }: Props) {
  return (
    <section className="pdf-section">
      <h2>{numero} | {titulo}</h2>
      <p>{intro}</p>

      {perguntas.map((pergunta) => (
        <article key={pergunta.label} className="pdf-question">
          <h3>Pergunta analisada: <span>{pergunta.label}</span></h3>
          <div className="pdf-question-content">
            <p>{pergunta.analise}</p>
            <div
              className="pdf-question-chart"
              aria-label={`Espaço reservado para o gráfico da pergunta de tipo ${pergunta.tipo}`}
            />
          </div>
        </article>
      ))}
    </section>
  );
}
