"use client";

import type { Servico } from "@/lib/types";
import { formatarDuracao, formatarPreco } from "@/lib/format";
import { selecionarParaAgendar } from "@/lib/selecao";
import LetterFade from "./LetterFade";
import Reino from "./Reino";

/** Tabela de preços no estilo de quadro de taverna, com linhas pontilhadas até o valor. */
export default function Servicos({ servicos }: { servicos: Servico[] }) {
  return (
    <section className="secao" id="servicos">
      <div className="conteiner conteiner-estreito">
        <Reino reino="Asgard" frase="O arsenal da casa" vertical="ARSENAL" />
        <LetterFade as="h2" text="Serviços e preços" className="titulo-secao" />
        <LetterFade
          as="p"
          variant="suave"
          className="texto-secao"
          text="Preço e duração à vista. Toque em agendar e o serviço já vai escolhido para o formulário."
        />

        {servicos.length === 0 ? (
          <p className="vazio">Nenhum serviço disponível no momento. Chame a gente no WhatsApp.</p>
        ) : (
          <ul className="cardapio">
            {servicos.map((s) => (
              <li key={s.id} className={`cardapio-item ${s.destaque ? "is-destaque" : ""}`}>
                <div className="cardapio-linha">
                  <LetterFade as="h3" text={s.nome} className="cardapio-nome" step={24} />
                  <span className="cardapio-pontos" aria-hidden="true" />
                  <strong className="cardapio-preco">{formatarPreco(s.preco)}</strong>
                </div>
                <div className="cardapio-detalhe">
                  <LetterFade as="p" variant="suave" text={s.descricao ?? ""} maxDuration={700} />
                  <span className="cardapio-meta">
                    <span>
                      <i className="fa-solid fa-hourglass-half" aria-hidden="true" /> {formatarDuracao(s.duracaoMinutos)}
                    </span>
                    {s.destaque && (
                      <em>
                        <i className="fa-solid fa-fire" aria-hidden="true" /> O mais pedido
                      </em>
                    )}
                  </span>
                </div>
                <button
                  type="button"
                  className="btn-texto"
                  onClick={() => selecionarParaAgendar({ tipo: "servico", id: s.id })}
                >
                  <i className="fa-solid fa-calendar-plus" aria-hidden="true" /> Agendar {s.nome.toLowerCase()}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
