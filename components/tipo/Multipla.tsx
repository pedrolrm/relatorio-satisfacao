import type { PerguntaMultiplaEscolha } from "@/mocks/pesquisa.mock";

type Props = {
  pergunta: PerguntaMultiplaEscolha;
};

export function Multipla({ pergunta }: Props) {
  return (
    <ul aria-label={pergunta.label}>
      {pergunta.opcoes.map((opcao) => (
        <li key={opcao}>{opcao}</li>
      ))}
    </ul>
  );
}
