"use client";

import { useMemo, useState, type FormEvent } from "react";
import { api, ApiError } from "@/lib/api";
import type { Pacote, Servico } from "@/lib/types";
import { formatarData, formatarPreco } from "@/lib/format";
import LetterFade from "../LetterFade";
import { useAviso } from "./Aviso";
import type { PropsAba } from "./Painel";
import { useDados } from "./useDados";

type Rascunho = {
  nome: string;
  descricao: string;
  servicoIds: number[];
  precoPromocional: string;
  dataInicio: string;
  dataFim: string;
  ativo: boolean;
};

const vazio: Rascunho = {
  nome: "",
  descricao: "",
  servicoIds: [],
  precoPromocional: "",
  dataInicio: "",
  dataFim: "",
  ativo: true,
};

const paraRascunho = (p: Pacote): Rascunho => ({
  nome: p.nome,
  descricao: p.descricao ?? "",
  servicoIds: p.servicos.map((s) => s.id),
  precoPromocional: String(p.precoPromocional),
  dataInicio: p.dataInicio ?? "",
  dataFim: p.dataFim ?? "",
  ativo: p.ativo,
});

export default function AbaPacotes({ token, onExpirou }: PropsAba) {
  const pacotes = useDados<Pacote[]>("/api/admin/pacotes", token, onExpirou);
  const servicos = useDados<Servico[]>("/api/admin/servicos", token, onExpirou);
  const [editando, setEditando] = useState<number | "novo" | null>(null);
  const avisar = useAviso();

  async function excluir(p: Pacote) {
    if (!window.confirm(`Excluir o pacote “${p.nome}”?`)) return;
    try {
      await api(`/api/admin/pacotes/${p.id}`, { method: "DELETE", token });
      avisar(`Pacote “${p.nome}” excluído`);
      pacotes.recarregar();
    } catch (err) {
      if (!onExpirou(err)) avisar((err as Error).message, "erro");
    }
  }

  const fechar = () => {
    setEditando(null);
    pacotes.recarregar();
  };

  return (
    <section>
      <div className="adm-topo">
        <div>
          <LetterFade as="h1" text="Pacotes promocionais" imediato />
          <p>Junte serviços e defina um preço menor que a soma. Com datas, a promoção sai do site sozinha no fim.</p>
        </div>
        {editando === null && (
          <button className="btn btn-latao" onClick={() => setEditando("novo")}>
            Novo pacote
          </button>
        )}
      </div>

      {(pacotes.erro || servicos.erro) && <p className="adm-erro">{pacotes.erro || servicos.erro}</p>}

      {editando === "novo" && servicos.dados && (
        <FormPacote
          inicial={vazio}
          servicos={servicos.dados}
          token={token}
          onExpirou={onExpirou}
          onFechar={fechar}
          onCancelar={() => setEditando(null)}
        />
      )}

      {pacotes.dados === null && !pacotes.erro && <p className="adm-carregando">Carregando pacotes…</p>}
      {pacotes.dados?.length === 0 && editando === null && (
        <p className="adm-vazio">Nenhum pacote ainda. Que tal um combo de corte e barba?</p>
      )}

      <div className="adm-lista">
        {pacotes.dados?.map((p) =>
          editando === p.id && servicos.dados ? (
            <FormPacote
              key={p.id}
              id={p.id}
              inicial={paraRascunho(p)}
              servicos={servicos.dados}
              token={token}
              onExpirou={onExpirou}
              onFechar={fechar}
              onCancelar={() => setEditando(null)}
            />
          ) : (
            <article key={p.id} className={`adm-cartao adm-pacote ${!p.vigente ? "is-inativo" : ""}`}>
              <div>
                <h2>{p.nome}</h2>
                <p className="adm-sub">{p.servicos.map((s) => s.nome).join(" + ")}</p>
                <p className="adm-sub">
                  {!p.ativo
                    ? "Desativado"
                    : !p.vigente
                      ? "Fora do período da promoção"
                      : p.dataFim
                        ? `No site até ${formatarData(p.dataFim)}`
                        : "No site, sem data para acabar"}
                </p>
              </div>
              <div className="adm-pacote-preco">
                <s>{formatarPreco(p.precoOriginal)}</s>
                <strong>{formatarPreco(p.precoPromocional)}</strong>
                <span>−{p.percentualDesconto}%</span>
              </div>
              <div className="adm-pacote-acoes">
                <button type="button" className="adm-btn-perigo" onClick={() => excluir(p)}>
                  Excluir
                </button>
                <button type="button" className="btn btn-linha btn-pequeno" onClick={() => setEditando(p.id)}>
                  Editar
                </button>
              </div>
            </article>
          ),
        )}
      </div>
    </section>
  );
}

type PropsForm = PropsAba & {
  id?: number;
  inicial: Rascunho;
  servicos: Servico[];
  onFechar: () => void;
  onCancelar: () => void;
};

function FormPacote({ id, inicial, servicos, token, onExpirou, onFechar, onCancelar }: PropsForm) {
  const avisar = useAviso();
  const [f, setF] = useState<Rascunho>(inicial);
  const [campos, setCampos] = useState<Record<string, string>>({});
  const [salvando, setSalvando] = useState(false);
  const novo = id === undefined;

  const set = <K extends keyof Rascunho>(k: K, v: Rascunho[K]) => setF((x) => ({ ...x, [k]: v }));

  // Conta ao vivo: soma dos serviços, economia e desconto
  const conta = useMemo(() => {
    const soma = servicos.filter((s) => f.servicoIds.includes(s.id)).reduce((t, s) => t + Number(s.preco), 0);
    const promo = Number(f.precoPromocional.replace(",", "."));
    const valido = f.precoPromocional !== "" && !Number.isNaN(promo);
    const economia = valido ? soma - promo : 0;
    return { soma, promo, valido, economia, pct: soma > 0 && valido ? Math.round((economia / soma) * 100) : 0 };
  }, [servicos, f.servicoIds, f.precoPromocional]);

  function alternar(idServico: number) {
    set(
      "servicoIds",
      f.servicoIds.includes(idServico) ? f.servicoIds.filter((x) => x !== idServico) : [...f.servicoIds, idServico],
    );
  }

  async function salvar(e: FormEvent) {
    e.preventDefault();
    setSalvando(true);
    setCampos({});
    try {
      await api(novo ? "/api/admin/pacotes" : `/api/admin/pacotes/${id}`, {
        method: novo ? "POST" : "PUT",
        token,
        body: {
          nome: f.nome,
          descricao: f.descricao,
          servicoIds: f.servicoIds,
          precoPromocional: conta.valido ? conta.promo : null,
          dataInicio: f.dataInicio || null,
          dataFim: f.dataFim || null,
          ativo: f.ativo,
        },
      });
      avisar(novo ? `Pacote “${f.nome}” criado` : `Pacote “${f.nome}” salvo`);
      onFechar();
    } catch (err) {
      if (onExpirou(err)) return;
      const ae = err as ApiError;
      setCampos(ae.campos ?? {});
      avisar(ae.message, "erro");
    } finally {
      setSalvando(false);
    }
  }

  const p = `p${id ?? "novo"}`;

  return (
    <form className="adm-cartao is-novo" onSubmit={salvar}>
      <h2 className="adm-cartao-titulo">{novo ? "Novo pacote" : `Editando “${inicial.nome}”`}</h2>

      <div className="adm-grade">
        <div className="adm-campo adm-campo-largo">
          <label htmlFor={`${p}-nome`}>Nome do pacote</label>
          <input id={`${p}-nome`} value={f.nome} onChange={(e) => set("nome", e.target.value)} placeholder="Ex.: Ritual do Jarl" aria-invalid={!!campos.nome} />
          <small className="adm-erro-campo">{campos.nome}</small>
        </div>
        <div className="adm-campo adm-campo-total">
          <label htmlFor={`${p}-desc`}>Descrição</label>
          <textarea id={`${p}-desc`} rows={2} value={f.descricao} onChange={(e) => set("descricao", e.target.value)} />
        </div>
      </div>

      <fieldset className="adm-servicos-escolha">
        <legend>Serviços incluídos</legend>
        {servicos.map((s) => (
          <label key={s.id} className={`adm-chip ${f.servicoIds.includes(s.id) ? "is-marcado" : ""}`}>
            <input type="checkbox" checked={f.servicoIds.includes(s.id)} onChange={() => alternar(s.id)} />
            {s.nome} <span>{formatarPreco(s.preco)}</span>
          </label>
        ))}
        <small className="adm-erro-campo">{campos.servicoIds}</small>
      </fieldset>

      <div className="adm-grade">
        <div className="adm-campo">
          <label htmlFor={`${p}-preco`}>Preço promocional (R$)</label>
          <input
            id={`${p}-preco`}
            inputMode="decimal"
            value={f.precoPromocional}
            onChange={(e) => set("precoPromocional", e.target.value)}
            placeholder="0,00"
            className="adm-preco"
            aria-invalid={!!campos.precoPromocional}
          />
          <small className="adm-erro-campo">{campos.precoPromocional}</small>
        </div>
        <div className="adm-campo">
          <label htmlFor={`${p}-ini`}>Começa em (opcional)</label>
          <input id={`${p}-ini`} type="date" value={f.dataInicio} onChange={(e) => set("dataInicio", e.target.value)} />
        </div>
        <div className="adm-campo">
          <label htmlFor={`${p}-fim`}>Termina em (opcional)</label>
          <input id={`${p}-fim`} type="date" value={f.dataFim} min={f.dataInicio || undefined} onChange={(e) => set("dataFim", e.target.value)} />
        </div>
      </div>

      <p className={`adm-conta ${conta.valido && conta.economia <= 0 ? "is-ruim" : ""}`} aria-live="polite">
        Separados: <strong>{formatarPreco(conta.soma)}</strong>
        {conta.valido && (
          <>
            {" "}· No pacote: <strong>{formatarPreco(conta.promo)}</strong> ·{" "}
            {conta.economia > 0
              ? `cliente economiza ${formatarPreco(conta.economia)} (${conta.pct}%)`
              : "o preço do pacote precisa ser menor que a soma"}
          </>
        )}
      </p>

      <div className="adm-cartao-pe">
        <label className="adm-check">
          <input type="checkbox" checked={f.ativo} onChange={(e) => set("ativo", e.target.checked)} />
          Aparece no site
        </label>
        <span className="adm-espaco" />
        <button type="button" className="btn btn-linha btn-pequeno" onClick={onCancelar}>
          Cancelar
        </button>
        <button className="btn btn-latao btn-pequeno" disabled={salvando}>
          {salvando ? "Salvando…" : novo ? "Criar pacote" : "Salvar pacote"}
        </button>
      </div>
    </form>
  );
}
