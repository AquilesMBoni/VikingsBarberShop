"use client";

import { useMemo, useState } from "react";
import { api } from "@/lib/api";
import type { Agendamento, StatusAgendamento } from "@/lib/types";
import { formatarData, formatarPreco, hojeISO, somenteDigitos } from "@/lib/format";
import LetterFade from "../LetterFade";
import { useAviso } from "./Aviso";
import type { PropsAba } from "./Painel";
import { useDados } from "./useDados";

const rotuloStatus: Record<StatusAgendamento, string> = {
  PENDENTE: "Aguardando confirmação",
  CONFIRMADO: "Confirmado",
  CONCLUIDO: "Atendido",
  CANCELADO: "Cancelado",
};

type Filtro = "proximos" | "pendentes" | "todos";

export default function AbaAgendamentos({ token, onExpirou }: PropsAba) {
  const { dados, setDados, erro, recarregar } = useDados<Agendamento[]>("/api/admin/agendamentos", token, onExpirou);
  const [filtro, setFiltro] = useState<Filtro>("proximos");
  const avisar = useAviso();
  const hoje = hojeISO();

  const lista = useMemo(() => {
    if (!dados) return [];
    const ordenada = [...dados].sort((a, b) => (a.data + a.horario).localeCompare(b.data + b.horario));
    if (filtro === "proximos") return ordenada.filter((a) => a.data >= hoje && a.status !== "CANCELADO");
    if (filtro === "pendentes") return ordenada.filter((a) => a.status === "PENDENTE");
    return ordenada.reverse();
  }, [dados, filtro, hoje]);

  const pendentes = dados?.filter((a) => a.status === "PENDENTE").length ?? 0;

  async function mudarStatus(a: Agendamento, status: StatusAgendamento) {
    try {
      const atualizado = await api<Agendamento>(`/api/admin/agendamentos/${a.id}/status`, {
        method: "PATCH",
        token,
        body: { status },
      });
      setDados((lista) => lista?.map((x) => (x.id === a.id ? atualizado : x)) ?? null);
      avisar(`Pedido de ${a.nomeCliente.split(" ")[0]}: ${rotuloStatus[status].toLowerCase()}`);
    } catch (err) {
      if (!onExpirou(err)) avisar((err as Error).message, "erro");
    }
  }

  function linkWhats(a: Agendamento) {
    const msg = encodeURIComponent(
      `Olá, ${a.nomeCliente.split(" ")[0]}! Aqui é da Vikings Barber Shop. Seu horário de ${a.descricaoItem} em ${formatarData(a.data)} às ${a.horario} está confirmado.`,
    );
    return `https://wa.me/55${somenteDigitos(a.telefone)}?text=${msg}`;
  }

  return (
    <section>
      <div className="adm-topo">
        <div>
          <LetterFade as="h1" text="Agendamentos" imediato />
          <p>
            {pendentes > 0
              ? `${pendentes} pedido${pendentes > 1 ? "s" : ""} aguardando sua confirmação.`
              : "Nenhum pedido aguardando confirmação."}
          </p>
        </div>
        <button className="btn btn-linha btn-pequeno" onClick={recarregar}>
          Atualizar lista
        </button>
      </div>

      <div className="adm-filtros" role="tablist" aria-label="Filtrar agendamentos">
        {(
          [
            ["proximos", "Próximos"],
            ["pendentes", "Aguardando confirmação"],
            ["todos", "Todos"],
          ] as [Filtro, string][]
        ).map(([id, rotulo]) => (
          <button key={id} role="tab" aria-selected={filtro === id} className={filtro === id ? "is-ativo" : ""} onClick={() => setFiltro(id)}>
            {rotulo}
          </button>
        ))}
      </div>

      {erro && <p className="adm-erro">{erro}</p>}
      {dados === null && !erro && <p className="adm-carregando">Carregando agendamentos…</p>}
      {dados && lista.length === 0 && (
        <p className="adm-vazio">Nada por aqui. Os pedidos feitos pelo site aparecem nesta lista.</p>
      )}

      {lista.length > 0 && (
        <div className="adm-tabela-wrap">
          <table className="adm-tabela">
            <thead>
              <tr>
                <th scope="col">Quando</th>
                <th scope="col">Cliente</th>
                <th scope="col">Serviço</th>
                <th scope="col">Valor</th>
                <th scope="col">Situação</th>
                <th scope="col"><span className="sr-only">Ações</span></th>
              </tr>
            </thead>
            <tbody>
              {lista.map((a) => (
                <tr key={a.id} className={`st-${a.status.toLowerCase()}`}>
                  <td>
                    <strong>{formatarData(a.data)}</strong>
                    <br />
                    {a.horario}
                  </td>
                  <td>
                    {a.nomeCliente}
                    <br />
                    <span className="adm-sub">{a.telefone}</span>
                    {a.observacoes && <p className="adm-obs">“{a.observacoes}”</p>}
                  </td>
                  <td>{a.descricaoItem}</td>
                  <td>{formatarPreco(a.valor)}</td>
                  <td>
                    <label className="sr-only" htmlFor={`st-${a.id}`}>Situação do pedido de {a.nomeCliente}</label>
                    <select id={`st-${a.id}`} value={a.status} onChange={(e) => mudarStatus(a, e.target.value as StatusAgendamento)}>
                      {Object.entries(rotuloStatus).map(([v, r]) => (
                        <option key={v} value={v}>{r}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <a className="btn-texto" href={linkWhats(a)} target="_blank" rel="noopener noreferrer">
                      WhatsApp
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
