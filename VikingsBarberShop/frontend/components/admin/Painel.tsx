"use client";

import { useState } from "react";
import Marca from "../Marca";
import AbaAgendamentos from "./AbaAgendamentos";
import AbaServicos from "./AbaServicos";
import AbaPacotes from "./AbaPacotes";
import AbaSite from "./AbaSite";
import { AvisoProvider } from "./Aviso";

export type PropsAba = { token: string; onExpirou: (e: unknown) => boolean };

const abas = [
  { id: "agendamentos", rotulo: "Agendamentos" },
  { id: "servicos", rotulo: "Serviços e preços" },
  { id: "pacotes", rotulo: "Pacotes promocionais" },
  { id: "site", rotulo: "Informações do site" },
] as const;

type IdAba = (typeof abas)[number]["id"];

type Props = PropsAba & { onSair: () => void };

export default function Painel({ token, onSair, onExpirou }: Props) {
  const [aba, setAba] = useState<IdAba>("agendamentos");
  const props = { token, onExpirou };

  return (
    <AvisoProvider>
      <div className="adm">
        <aside className="adm-lateral">
          <div className="adm-marca">
            <Marca tamanho={30} />
            <span>Painel do barbeiro</span>
          </div>
          <nav aria-label="Seções do painel">
            {abas.map((a) => (
              <button
                key={a.id}
                type="button"
                className={aba === a.id ? "is-ativa" : ""}
                aria-current={aba === a.id ? "page" : undefined}
                onClick={() => setAba(a.id)}
              >
                {a.rotulo}
              </button>
            ))}
          </nav>
          <div className="adm-lateral-pe">
            <a href="/" target="_blank" rel="noopener noreferrer">
              Abrir o site
            </a>
            <button type="button" onClick={onSair}>
              Sair
            </button>
          </div>
        </aside>

        <main className="adm-conteudo">
          {aba === "agendamentos" && <AbaAgendamentos {...props} />}
          {aba === "servicos" && <AbaServicos {...props} />}
          {aba === "pacotes" && <AbaPacotes {...props} />}
          {aba === "site" && <AbaSite {...props} />}
        </main>
      </div>
    </AvisoProvider>
  );
}
