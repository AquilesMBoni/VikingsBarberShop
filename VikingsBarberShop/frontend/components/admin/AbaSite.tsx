"use client";

import { useEffect, useState, type FormEvent } from "react";
import { api, ApiError } from "@/lib/api";
import type { SiteConfig } from "@/lib/types";
import LetterFade from "../LetterFade";
import { useAviso } from "./Aviso";
import type { PropsAba } from "./Painel";

type Campo = { k: keyof SiteConfig; rotulo: string; dica?: string; longo?: boolean; largo?: boolean };

const grupos: { titulo: string; campos: Campo[] }[] = [
  {
    titulo: "Identidade",
    campos: [
      { k: "nomeBarbearia", rotulo: "Nome da barbearia" },
      { k: "slogan", rotulo: "Frase acima do título", largo: true },
    ],
  },
  {
    titulo: "Topo do site",
    campos: [
      { k: "heroTitulo", rotulo: "Título principal", largo: true },
      { k: "heroSubtitulo", rotulo: "Texto abaixo do título", longo: true },
      { k: "heroVideoUrl", rotulo: "Vídeo do topo", dica: "Arquivo em public/videos (ex.: /videos/hero.mp4) ou um link .mp4", largo: true },
      { k: "heroPosterUrl", rotulo: "Imagem de capa", dica: "Aparece enquanto o vídeo carrega ou se ele faltar", largo: true },
    ],
  },
  {
    titulo: "Sobre a barbearia",
    campos: [
      { k: "sobreTitulo", rotulo: "Título", largo: true },
      { k: "sobreTexto", rotulo: "Texto", longo: true },
    ],
  },
  {
    titulo: "Contato",
    campos: [
      { k: "endereco", rotulo: "Endereço", largo: true },
      { k: "cidade", rotulo: "Cidade/UF" },
      { k: "cep", rotulo: "CEP" },
      { k: "telefone", rotulo: "Telefone" },
      { k: "whatsapp", rotulo: "WhatsApp", dica: "Só números, com 55 e DDD: 5519999999999" },
      { k: "email", rotulo: "E-mail" },
      { k: "instagram", rotulo: "Link do Instagram" },
      { k: "facebook", rotulo: "Link do Facebook" },
    ],
  },
  {
    titulo: "Horário de funcionamento",
    campos: [
      { k: "horarioSemana", rotulo: "Dias de semana" },
      { k: "horarioSabado", rotulo: "Sábado" },
      { k: "horarioFechado", rotulo: "Dias fechados" },
    ],
  },
];

export default function AbaSite({ token, onExpirou }: PropsAba) {
  const avisar = useAviso();
  const [f, setF] = useState<SiteConfig | null>(null);
  const [campos, setCampos] = useState<Record<string, string>>({});
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    api<SiteConfig>("/api/site", { cache: "no-store" })
      .then(setF)
      .catch((e) => setErro((e as Error).message));
  }, []);

  async function salvar(e: FormEvent) {
    e.preventDefault();
    if (!f) return;
    setSalvando(true);
    setCampos({});
    try {
      setF(await api<SiteConfig>("/api/admin/site", { method: "PUT", token, body: f }));
      avisar("Informações do site salvas");
    } catch (err) {
      if (onExpirou(err)) return;
      const ae = err as ApiError;
      setCampos(ae.campos ?? {});
      avisar(ae.message, "erro");
    } finally {
      setSalvando(false);
    }
  }

  return (
    <section>
      <div className="adm-topo">
        <div>
          <LetterFade as="h1" text="Informações do site" imediato />
          <p>O que for salvo aqui aparece no site na próxima vez que a página for aberta.</p>
        </div>
      </div>

      {erro && <p className="adm-erro">{erro}</p>}
      {!f && !erro && <p className="adm-carregando">Carregando…</p>}

      {f && (
        <form onSubmit={salvar} className="adm-form-site">
          {grupos.map((g) => (
            <fieldset key={g.titulo} className="adm-cartao">
              <legend>{g.titulo}</legend>
              <div className="adm-grade">
                {g.campos.map((c) => (
                  <div key={c.k} className={`adm-campo ${c.longo ? "adm-campo-total" : c.largo ? "adm-campo-largo" : ""}`}>
                    <label htmlFor={`site-${c.k}`}>{c.rotulo}</label>
                    {c.longo ? (
                      <textarea
                        id={`site-${c.k}`}
                        rows={4}
                        value={f[c.k] ?? ""}
                        onChange={(e) => setF({ ...f, [c.k]: e.target.value })}
                        aria-invalid={!!campos[c.k]}
                      />
                    ) : (
                      <input
                        id={`site-${c.k}`}
                        value={f[c.k] ?? ""}
                        onChange={(e) => setF({ ...f, [c.k]: e.target.value })}
                        aria-invalid={!!campos[c.k]}
                      />
                    )}
                    {c.dica && <small className="adm-dica">{c.dica}</small>}
                    <small className="adm-erro-campo">{campos[c.k]}</small>
                  </div>
                ))}
              </div>
            </fieldset>
          ))}
          <div className="adm-barra-salvar">
            <button className="btn btn-latao" disabled={salvando}>
              {salvando ? "Salvando…" : "Salvar informações"}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
