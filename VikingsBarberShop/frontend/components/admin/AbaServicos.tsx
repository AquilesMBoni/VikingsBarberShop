"use client";

import { useEffect, useState, type FormEvent } from "react";
import { api, ApiError } from "@/lib/api";
import type { Servico } from "@/lib/types";
import LetterFade from "../LetterFade";
import { useAviso } from "./Aviso";
import type { PropsAba } from "./Painel";
import { useDados } from "./useDados";

type Rascunho = Omit<Servico, "id">;

const vazio: Rascunho = { nome: "", descricao: "", preco: 0, duracaoMinutos: 30, destaque: false, ativo: true, ordem: 99 };

export default function AbaServicos({ token, onExpirou }: PropsAba) {
  const { dados, erro, recarregar } = useDados<Servico[]>("/api/admin/servicos", token, onExpirou);
  const [criando, setCriando] = useState(false);

  return (
    <section>
      <div className="adm-topo">
        <div>
          <LetterFade as="h1" text="Serviços e preços" imediato />
          <p>Altere o preço e clique em salvar. Serviços desativados somem do site, mas ficam no histórico.</p>
        </div>
        {!criando && (
          <button className="btn btn-latao" onClick={() => setCriando(true)}>
            Novo serviço
          </button>
        )}
      </div>

      {erro && <p className="adm-erro">{erro}</p>}

      {criando && (
        <FormServico
          inicial={vazio}
          token={token}
          onExpirou={onExpirou}
          onSalvo={() => {
            setCriando(false);
            recarregar();
          }}
          onCancelar={() => setCriando(false)}
        />
      )}

      {dados === null && !erro && <p className="adm-carregando">Carregando serviços…</p>}
      {dados?.length === 0 && <p className="adm-vazio">Nenhum serviço ainda. Crie o primeiro em “Novo serviço”.</p>}

      <div className="adm-lista">
        {dados?.map((s) => (
          <FormServico key={s.id} id={s.id} inicial={s} token={token} onExpirou={onExpirou} onSalvo={recarregar} />
        ))}
      </div>
    </section>
  );
}

/** Os inputs numéricos devolvem texto; converte para comparar com o que veio da API. */
function normalizar(r: Rascunho) {
  return { ...r, descricao: r.descricao ?? "", preco: Number(r.preco), duracaoMinutos: Number(r.duracaoMinutos), ordem: Number(r.ordem) };
}

type PropsForm = PropsAba & {
  id?: number;
  inicial: Rascunho;
  onSalvo: () => void;
  onCancelar?: () => void;
};

function FormServico({ id, inicial, token, onExpirou, onSalvo, onCancelar }: PropsForm) {
  const avisar = useAviso();
  const [f, setF] = useState<Rascunho>(inicial);
  const [campos, setCampos] = useState<Record<string, string>>({});
  const [salvando, setSalvando] = useState(false);
  const novo = id === undefined;
  const alterado = JSON.stringify(normalizar(f)) !== JSON.stringify(normalizar(inicial));

  // Depois de salvar, a lista é recarregada: sincroniza o formulário com o valor do banco
  useEffect(() => setF(inicial), [inicial]);

  const set = <K extends keyof Rascunho>(k: K, v: Rascunho[K]) => setF((x) => ({ ...x, [k]: v }));

  async function salvar(e: FormEvent) {
    e.preventDefault();
    setSalvando(true);
    setCampos({});
    try {
      await api(novo ? "/api/admin/servicos" : `/api/admin/servicos/${id}`, {
        method: novo ? "POST" : "PUT",
        token,
        body: { ...f, preco: Number(f.preco), duracaoMinutos: Number(f.duracaoMinutos), ordem: Number(f.ordem) },
      });
      avisar(novo ? `Serviço “${f.nome}” criado` : `“${f.nome}” salvo`);
      onSalvo();
    } catch (err) {
      if (onExpirou(err)) return;
      const ae = err as ApiError;
      setCampos(ae.campos ?? {});
      avisar(ae.message, "erro");
    } finally {
      setSalvando(false);
    }
  }

  async function excluir() {
    if (!window.confirm(`Excluir o serviço “${inicial.nome}”? Essa ação não pode ser desfeita.`)) return;
    try {
      await api(`/api/admin/servicos/${id}`, { method: "DELETE", token });
      avisar(`“${inicial.nome}” excluído`);
      onSalvo();
    } catch (err) {
      if (!onExpirou(err)) avisar((err as Error).message, "erro");
    }
  }

  const prefixo = `s${id ?? "novo"}`;

  return (
    <form className={`adm-cartao ${!f.ativo ? "is-inativo" : ""} ${novo ? "is-novo" : ""}`} onSubmit={salvar}>
      <div className="adm-grade adm-grade-servico">
        <div className="adm-campo adm-campo-largo">
          <label htmlFor={`${prefixo}-nome`}>Nome</label>
          <input id={`${prefixo}-nome`} value={f.nome} onChange={(e) => set("nome", e.target.value)} aria-invalid={!!campos.nome} />
          <small className="adm-erro-campo">{campos.nome}</small>
        </div>
        <div className="adm-campo">
          <label htmlFor={`${prefixo}-preco`}>Preço (R$)</label>
          <input
            id={`${prefixo}-preco`}
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={f.preco}
            onChange={(e) => set("preco", e.target.value as unknown as number)}
            aria-invalid={!!campos.preco}
            className="adm-preco"
          />
          <small className="adm-erro-campo">{campos.preco}</small>
        </div>
        <div className="adm-campo">
          <label htmlFor={`${prefixo}-dur`}>Duração (min)</label>
          <input
            id={`${prefixo}-dur`}
            type="number"
            min="5"
            step="5"
            value={f.duracaoMinutos}
            onChange={(e) => set("duracaoMinutos", e.target.value as unknown as number)}
            aria-invalid={!!campos.duracaoMinutos}
          />
          <small className="adm-erro-campo">{campos.duracaoMinutos}</small>
        </div>
        <div className="adm-campo">
          <label htmlFor={`${prefixo}-ordem`}>Ordem no site</label>
          <input
            id={`${prefixo}-ordem`}
            type="number"
            value={f.ordem}
            onChange={(e) => set("ordem", e.target.value as unknown as number)}
          />
        </div>
        <div className="adm-campo adm-campo-total">
          <label htmlFor={`${prefixo}-desc`}>Descrição</label>
          <textarea id={`${prefixo}-desc`} rows={2} value={f.descricao ?? ""} onChange={(e) => set("descricao", e.target.value)} />
        </div>
      </div>

      <div className="adm-cartao-pe">
        <label className="adm-check">
          <input type="checkbox" checked={f.ativo} onChange={(e) => set("ativo", e.target.checked)} />
          Aparece no site
        </label>
        <label className="adm-check">
          <input type="checkbox" checked={f.destaque} onChange={(e) => set("destaque", e.target.checked)} />
          Marcar como “o mais pedido”
        </label>
        <span className="adm-espaco" />
        {!novo && (
          <button type="button" className="adm-btn-perigo" onClick={excluir}>
            Excluir
          </button>
        )}
        {novo && onCancelar && (
          <button type="button" className="btn btn-linha btn-pequeno" onClick={onCancelar}>
            Cancelar
          </button>
        )}
        <button className="btn btn-latao btn-pequeno" disabled={salvando || (!novo && !alterado)}>
          {salvando ? "Salvando…" : novo ? "Criar serviço" : "Salvar"}
        </button>
      </div>
    </form>
  );
}
