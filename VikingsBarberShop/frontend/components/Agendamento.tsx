"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { api, ApiError } from "@/lib/api";
import type { Agendamento as AgendamentoT, HorarioDisponivel, Pacote, Servico, SiteConfig } from "@/lib/types";
import { diaFechado, formatarData, formatarPreco, hojeISO, mascaraTelefone } from "@/lib/format";
import { aoSelecionar } from "@/lib/selecao";
import LetterFade from "./LetterFade";
import Reino from "./Reino";

type Props = { servicos: Servico[]; pacotes: Pacote[]; site: SiteConfig };
type Erros = Partial<Record<"nomeCliente" | "telefone" | "item" | "data" | "horario" | "geral", string>>;

export default function Agendamento({ servicos, pacotes, site }: Props) {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [item, setItem] = useState(""); // "servico:1" ou "pacote:2"
  const [data, setData] = useState("");
  const [horario, setHorario] = useState("");
  const [observacoes, setObservacoes] = useState("");

  const [horarios, setHorarios] = useState<HorarioDisponivel[]>([]);
  const [carregandoHorarios, setCarregandoHorarios] = useState(false);
  const [erros, setErros] = useState<Erros>({});
  const [enviando, setEnviando] = useState(false);
  const [confirmado, setConfirmado] = useState<AgendamentoT | null>(null);

  const hoje = hojeISO();

  // Recebe a escolha feita nos botões "Agendar" dos serviços e pacotes
  useEffect(() => aoSelecionar((s) => setItem(`${s.tipo}:${s.id}`)), []);

  // Busca os horários livres sempre que a data muda
  useEffect(() => {
    setHorario("");
    setHorarios([]);
    if (!data || data < hoje || diaFechado(data)) return;

    let cancelado = false;
    setCarregandoHorarios(true);
    api<HorarioDisponivel[]>(`/api/agendamentos/horarios?data=${data}`)
      .then((lista) => !cancelado && setHorarios(lista))
      .catch((e: ApiError) => !cancelado && setErros((er) => ({ ...er, horario: e.message })))
      .finally(() => !cancelado && setCarregandoHorarios(false));
    return () => {
      cancelado = true;
    };
  }, [data, hoje]);

  const avisoData = useMemo(() => {
    if (!data) return null;
    if (data < hoje) return "Essa data já passou.";
    if (diaFechado(data)) return "Não abrimos aos domingos e segundas. Escolha de terça a sábado.";
    return null;
  }, [data, hoje]);

  function validar(): Erros {
    const e: Erros = {};
    if (nome.trim().length < 3) e.nomeCliente = "Informe seu nome (mínimo de 3 letras).";
    if (!/^\(\d{2}\) \d{4,5}-\d{4}$/.test(telefone)) e.telefone = "Digite o WhatsApp com DDD, ex.: (19) 99999-9999.";
    if (!item) e.item = "Escolha um serviço ou pacote.";
    if (!data) e.data = "Escolha a data.";
    else if (avisoData) e.data = avisoData;
    if (!horario) e.horario = "Escolha um horário.";
    return e;
  }

  async function enviar(ev: FormEvent) {
    ev.preventDefault();
    const e = validar();
    setErros(e);
    if (Object.keys(e).length) return;

    const [tipo, id] = item.split(":");
    setEnviando(true);
    try {
      const resp = await api<AgendamentoT>("/api/agendamentos", {
        method: "POST",
        body: {
          nomeCliente: nome.trim(),
          telefone,
          servicoId: tipo === "servico" ? Number(id) : null,
          pacoteId: tipo === "pacote" ? Number(id) : null,
          data,
          horario,
          observacoes: observacoes.trim() || null,
        },
      });
      setConfirmado(resp);
      // O formulário encolhe ao virar confirmação: traz a confirmação para a tela
      requestAnimationFrame(() =>
        document.getElementById("agendamento")?.scrollIntoView({ behavior: "smooth", block: "start" }),
      );
    } catch (err) {
      const apiErr = err as ApiError;
      setErros({ ...apiErr.campos, geral: apiErr.message });
      // Se o horário foi tomado por outra pessoa, recarrega a lista
      if (apiErr.status === 409 && data) {
        api<HorarioDisponivel[]>(`/api/agendamentos/horarios?data=${data}`).then(setHorarios).catch(() => {});
      }
    } finally {
      setEnviando(false);
    }
  }

  function novoPedido() {
    setConfirmado(null);
    setNome("");
    setTelefone("");
    setItem("");
    setData("");
    setObservacoes("");
    setErros({});
  }

  const mensagemWhats = confirmado
    ? encodeURIComponent(
        `Olá! Fiz o pedido nº ${confirmado.id} pelo site: ${confirmado.descricaoItem} em ${formatarData(confirmado.data)} às ${confirmado.horario}.`,
      )
    : "";

  return (
    <section className="secao" id="agendamento">
      <div className="conteiner agenda">
        <div className="agenda-intro">
          <Reino reino="Bifröst" frase="A ponte até a sua cadeira" />
          <LetterFade as="h2" text="Reserve sua cadeira" className="titulo-secao" />
          <LetterFade
            as="p"
            variant="suave"
            className="texto-secao"
            text="Escolha o serviço, o dia e um horário livre. O barbeiro confirma pelo WhatsApp."
          />
          <dl className="agenda-info">
            <div>
              <dt>Horário</dt>
              <dd>
                {site.horarioSemana}
                <br />
                {site.horarioSabado}
                <br />
                {site.horarioFechado}
              </dd>
            </div>
            <div>
              <dt>Endereço</dt>
              <dd>
                {site.endereco}
                <br />
                {site.cidade}
              </dd>
            </div>
          </dl>
        </div>

        {confirmado ? (
          <div className="agenda-ok" role="status">
            <LetterFade as="h3" text="Pedido enviado" imediato />
            <p>
              {confirmado.nomeCliente.split(" ")[0]}, seu pedido de <strong>{confirmado.descricaoItem}</strong> para{" "}
              <strong>
                {formatarData(confirmado.data)} às {confirmado.horario}
              </strong>{" "}
              ({formatarPreco(confirmado.valor)}) chegou ao barbeiro. Ele vai confirmar pelo WhatsApp.
            </p>
            <div className="agenda-ok-acoes">
              {site.whatsapp && (
                <a
                  className="btn btn-latao"
                  href={`https://wa.me/${site.whatsapp}?text=${mensagemWhats}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Avisar no WhatsApp
                </a>
              )}
              <button type="button" className="btn btn-linha" onClick={novoPedido}>
                Fazer outro pedido
              </button>
            </div>
          </div>
        ) : (
          <form className="formulario" onSubmit={enviar} noValidate>
            <div className="campo">
              <label htmlFor="nome">Nome</label>
              <input
                id="nome"
                autoComplete="name"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                aria-invalid={!!erros.nomeCliente}
                aria-describedby="erro-nome"
                placeholder="Como devemos chamar você?"
              />
              <small id="erro-nome" className="erro">{erros.nomeCliente}</small>
            </div>

            <div className="campo">
              <label htmlFor="telefone">WhatsApp</label>
              <input
                id="telefone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                value={telefone}
                onChange={(e) => setTelefone(mascaraTelefone(e.target.value))}
                aria-invalid={!!erros.telefone}
                aria-describedby="erro-telefone"
                placeholder="(19) 99999-9999"
              />
              <small id="erro-telefone" className="erro">{erros.telefone}</small>
            </div>

            <div className="campo campo-cheio">
              <label htmlFor="item">Serviço ou pacote</label>
              <select
                id="item"
                value={item}
                onChange={(e) => setItem(e.target.value)}
                aria-invalid={!!erros.item}
                aria-describedby="erro-item"
              >
                <option value="" disabled>
                  Escolha uma opção
                </option>
                <optgroup label="Serviços">
                  {servicos.map((s) => (
                    <option key={s.id} value={`servico:${s.id}`}>
                      {s.nome} · {formatarPreco(s.preco)}
                    </option>
                  ))}
                </optgroup>
                {pacotes.length > 0 && (
                  <optgroup label="Pacotes promocionais">
                    {pacotes.map((p) => (
                      <option key={p.id} value={`pacote:${p.id}`}>
                        {p.nome} · {formatarPreco(p.precoPromocional)}
                      </option>
                    ))}
                  </optgroup>
                )}
              </select>
              <small id="erro-item" className="erro">{erros.item}</small>
            </div>

            <div className="campo">
              <label htmlFor="data">Data</label>
              <input
                id="data"
                type="date"
                min={hoje}
                value={data}
                onChange={(e) => setData(e.target.value)}
                aria-invalid={!!(erros.data || avisoData)}
                aria-describedby="erro-data"
              />
              <small id="erro-data" className="erro">{avisoData ?? erros.data}</small>
            </div>

            <fieldset className="campo campo-cheio horarios" aria-describedby="erro-horario">
              <legend>Horário</legend>
              {!data || avisoData ? (
                <p className="dica">Escolha uma data de terça a sábado para ver os horários livres.</p>
              ) : carregandoHorarios ? (
                <p className="dica">Procurando horários livres…</p>
              ) : horarios.length === 0 ? (
                <p className="dica">Nenhum horário para esse dia.</p>
              ) : (
                <div className="horarios-grade">
                  {horarios.map((h) => (
                    <label key={h.horario} className={`horario ${!h.disponivel ? "is-ocupado" : ""}`}>
                      <input
                        type="radio"
                        name="horario"
                        value={h.horario}
                        checked={horario === h.horario}
                        disabled={!h.disponivel}
                        onChange={() => setHorario(h.horario)}
                      />
                      <span>{h.horario}</span>
                      {!h.disponivel && <span className="sr-only"> (ocupado)</span>}
                    </label>
                  ))}
                </div>
              )}
              <small id="erro-horario" className="erro">{erros.horario}</small>
            </fieldset>

            <div className="campo campo-cheio">
              <label htmlFor="obs">
                Observações <span className="opcional">(opcional)</span>
              </label>
              <textarea
                id="obs"
                rows={3}
                maxLength={500}
                value={observacoes}
                onChange={(e) => setObservacoes(e.target.value)}
                placeholder="Alguma preferência de corte ou de barbeiro?"
              />
            </div>

            {erros.geral && (
              <p className="erro-geral" role="alert">
                {erros.geral}
              </p>
            )}

            <button type="submit" className="btn btn-latao btn-cheio" disabled={enviando}>
              {enviando ? "Enviando pedido…" : "Enviar pedido de horário"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
