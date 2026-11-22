"use client";

import { useEffect, useState } from "react";
import Marca from "./Marca";

const links = [
  { href: "#sobre", rotulo: "A casa" },
  { href: "#servicos", rotulo: "Serviços" },
  { href: "#pacotes", rotulo: "Promoções" },
  { href: "#galeria", rotulo: "Galeria" },
  { href: "#contato", rotulo: "Contato" },
];

export default function Cabecalho({ nome }: { nome: string }) {
  const [aberto, setAberto] = useState(false);
  const [solido, setSolido] = useState(false);

  useEffect(() => {
    const aoRolar = () => setSolido(window.scrollY > 40);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  return (
    <header className={`cabecalho ${solido ? "is-solido" : ""} ${aberto ? "is-aberto" : ""}`}>
      <a href="#inicio" className="cabecalho-marca" aria-label={`${nome}, voltar ao início`}>
        <Marca />
        <span>{nome}</span>
      </a>

      <button
        className="cabecalho-menu"
        type="button"
        aria-expanded={aberto}
        aria-controls="menu-principal"
        onClick={() => setAberto((v) => !v)}
      >
        <span className="sr-only">{aberto ? "Fechar menu" : "Abrir menu"}</span>
        <i />
        <i />
      </button>

      <nav id="menu-principal" aria-label="Navegação principal">
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setAberto(false)}>
                {l.rotulo}
              </a>
            </li>
          ))}
          <li>
            <a href="#agendamento" className="btn btn-latao btn-pequeno" onClick={() => setAberto(false)}>
              Agendar
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
