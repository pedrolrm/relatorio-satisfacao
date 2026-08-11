import type { PerguntaEscala } from "@/mocks/pesquisa.mock";

type Props = {
  pergunta: PerguntaEscala;
};

export function Escala({ pergunta }: Props) {
  return (
    <span>
      {pergunta.escala.minimo} a {pergunta.escala.maximo}
    </span>
  );
}
