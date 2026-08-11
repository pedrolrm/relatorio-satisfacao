import type { PerguntaTexto } from "@/mocks/pesquisa.mock";

type Props = {
  pergunta: PerguntaTexto;
};

export function Texto({ pergunta }: Props) {
  return <p>{pergunta.analise}</p>;
}
