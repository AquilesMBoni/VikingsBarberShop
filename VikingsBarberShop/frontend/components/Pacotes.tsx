"use client";

import type { Pacote } from "@/lib/types";
import { formatarData, formatarDuracao, formatarPreco } from "@/lib/format";
import { selecionarParaAgendar } from "@/lib/selecao";
import LetterFade from "./LetterFade";
import Reino from "./Reino";

export default function Pacotes({ pacotes }: { pacotes: Pacote[] }) {
  if (pacotes.length === 0) return null;

  return (
    <section className="secao secao-ferro" id="pacotes">
      <div className="conteiner">
        <Reino reino="Valhalla" frase="Saques e recompensas" vertical="SAQUE" />
        <LetterFade as="h2" text="Pacotes da casa" className="titulo-secao" />
        <LetterFade
          as="p"
          variant="suave"
          className="texto-secao"
          text="Serviços combinados por um preço menor do que separados."
        />

        <div className="pacotes">
          {pacotes.map((p) => (
            <article key={p.id} className="pacote">
              <header>
                <LetterFade as="h3" text={p.nome} className="pacote-nome" />
                {p.dataFim && (
                  <span className="pacote-validade">
                    <i className="fa-solid fa-hourglass-end" aria-hidden="true" /> Até {formatarData(p.dataFim)}
                  </span>
                )}
              </header>
              {p.descricao && <LetterFade as="p" variant="suave" className="pacote-desc" text={p.descricao} />}

              <ul className="pacote-itens">
                {p.servicos.map((s) => (
                  <li key={s.id}>
                    <span>{s.nome}</span>
                    <s>{formatarPreco(s.preco)}</s>
                  </li>
                ))}
              </ul>

              <div className="pacote-preco">
                <div>
                  <s>{formatarPreco(p.precoOriginal)}</s>
                  <strong>{formatarPreco(p.precoPromocional)}</strong>
                </div>
                <p>
                  Você economiza {formatarPreco(p.economia)} ({p.percentualDesconto}%) · cerca de{" "}
                  {formatarDuracao(p.duracaoTotalMinutos)}
                </p>
              </div>

              <button
                type="button"
                className="btn btn-latao"
                onClick={() => selecionarParaAgendar({ tipo: "pacote", id: p.id })}
              >
                Agendar este pacote
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
