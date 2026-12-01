import { pacotesFallback, servicosFallback, siteFallback } from "./fallback";
import { diaFechado, hojeISO } from "./format";
import type { Agendamento, HorarioDisponivel, Pacote, Servico, SiteConfig, StatusAgendamento } from "./types";

/**
 * Modo demonstração: o site roda sem o backend (ex.: deploy na Vercel).
 * Ative com NEXT_PUBLIC_DEMO_MODE=true. As rotas da API são simuladas no navegador, com as mesmas
 * regras do Spring Boot (horários, dias fechados, conflito de horário, login do painel), e os dados
 * ficam no localStorage de quem está testando. Nada sai do navegador.
 */
export const DEMO = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

/** Credenciais do painel na demo (as mesmas de exemplo do README). */
export const DEMO_USUARIO = "barbeiro";
export const DEMO_SENHA = "vikings123";

const CHAVE = "vikings.demo.banco";
const TOKEN = "demo-token";

const HORARIOS_SEMANA = ["09:00", "10:00", "11:00", "13:30", "14:30", "15:30", "16:30", "17:30", "18:30"];
const HORARIOS_SABADO = ["09:00", "10:00", "11:00", "13:30", "14:30", "15:30"];

type Banco = { site: SiteConfig; servicos: Servico[]; pacotes: Pacote[]; agendamentos: Agendamento[]; seq: number };

/** Erro no mesmo formato do ApiError (status, mensagem, campos). */
export class DemoErro extends Error {
  constructor(public status: number, mensagem: string, public campos: Record<string, string> = {}) {
    super(mensagem);
  }
}

const centavos = (v: number) => Math.round(v * 100) / 100;

function somarDias(iso: string, dias: number) {
  const [a, m, d] = iso.split("-").map(Number);
  return hojeISO(new Date(a, m - 1, d + dias));
}

function proximoDiaAberto(iso: string) {
  let d = iso;
  while (diaFechado(d)) d = somarDias(d, 1);
  return d;
}

function horariosPara(data: string) {
  const [a, m, d] = data.split("-").map(Number);
  return new Date(a, m - 1, d).getDay() === 6 ? HORARIOS_SABADO : HORARIOS_SEMANA;
}

function vigente(p: Pacote, hoje = hojeISO()) {
  return p.ativo && (!p.dataInicio || hoje >= p.dataInicio) && (!p.dataFim || hoje <= p.dataFim);
}

function montarPacote(base: Omit<Pacote, "precoOriginal" | "economia" | "percentualDesconto" | "duracaoTotalMinutos" | "vigente">): Pacote {
  const precoOriginal = centavos(base.servicos.reduce((s, x) => s + x.preco, 0));
  const economia = centavos(Math.max(0, precoOriginal - base.precoPromocional));
  const p: Pacote = {
    ...base,
    precoOriginal,
    economia,
    percentualDesconto: precoOriginal ? Math.round((economia / precoOriginal) * 100) : 0,
    duracaoTotalMinutos: base.servicos.reduce((s, x) => s + x.duracaoMinutos, 0),
    vigente: false,
  };
  p.vigente = vigente(p);
  return p;
}

/** Alguns pedidos de exemplo, com datas relativas a hoje, para o painel não começar vazio. */
function agendamentosIniciais(): Agendamento[] {
  const hoje = hojeISO();
  const d1 = proximoDiaAberto(somarDias(hoje, 1));
  const d2 = proximoDiaAberto(somarDias(d1, 1));
  const ontem = somarDias(hoje, -2);
  const criado = new Date().toISOString().slice(0, 19);
  const ag = (id: number, nomeCliente: string, descricaoItem: string, valor: number, data: string, horario: string, status: StatusAgendamento, observacoes: string | null = null): Agendamento => ({
    id, nomeCliente, telefone: "(19) 99999-0000", descricaoItem, valor, data, horario, observacoes, status, criadoEm: criado,
  });
  return [
    ag(1, "Bruno Almeida", "Corte viking", 50, ontem, "10:00", "CONCLUIDO"),
    ag(2, "Rafael Souza", "Pacote Ritual do Jarl", 75, d1, "09:00", "CONFIRMADO"),
    ag(3, "Diego Martins", "Barba de guerreiro", 40, d1, "14:30", "PENDENTE", "Primeira vez na barbearia."),
    ag(4, "Lucas Ferreira", "Tranças nórdicas", 60, d2, "11:00", "PENDENTE"),
  ];
}

function bancoInicial(): Banco {
  return {
    site: { ...siteFallback },
    servicos: servicosFallback.map((s) => ({ ...s })),
    pacotes: pacotesFallback.map((p) => ({ ...p, servicos: p.servicos.map((s) => ({ ...s })) })),
    agendamentos: agendamentosIniciais(),
    seq: 4,
  };
}

function ler(): Banco {
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (bruto) return JSON.parse(bruto) as Banco;
  } catch {
    /* sem armazenamento: usa o banco inicial */
  }
  return bancoInicial();
}

function gravar(b: Banco) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(b));
  } catch {
    /* ignora */
  }
}

const esperar = (ms: number) => new Promise((r) => setTimeout(r, ms));

const ordenarServicos = (l: Servico[]) => [...l].sort((a, b) => a.ordem - b.ordem || a.id - b.id);

type Corpo = Record<string, unknown>;

/** Responde às mesmas rotas da API Spring Boot, só que no navegador. */
export async function demoApi<T>(caminho: string, metodo: string, corpo: Corpo | undefined, token?: string | null): Promise<T> {
  await esperar(250);
  const url = new URL(caminho, "http://demo");
  const rota = url.pathname;
  const b = ler();
  const responder = (v: unknown) => v as T;

  // ---------- Público ----------
  if (metodo === "GET" && rota === "/api/site") return responder(b.site);
  if (metodo === "GET" && rota === "/api/servicos") return responder(ordenarServicos(b.servicos.filter((s) => s.ativo)));
  if (metodo === "GET" && rota === "/api/pacotes") return responder(b.pacotes.map((p) => ({ ...p, vigente: vigente(p) })).filter((p) => p.vigente));

  if (metodo === "GET" && rota === "/api/agendamentos/horarios") {
    const data = url.searchParams.get("data") ?? "";
    const hoje = hojeISO();
    if (!data || diaFechado(data) || data < hoje) return responder([]);
    const ocupados = new Set(b.agendamentos.filter((a) => a.data === data && a.status !== "CANCELADO").map((a) => a.horario));
    const agora = new Date().toTimeString().slice(0, 5);
    return responder(
      horariosPara(data).map<HorarioDisponivel>((h) => ({ horario: h, disponivel: !ocupados.has(h) && !(data === hoje && h < agora) })),
    );
  }

  if (metodo === "POST" && rota === "/api/agendamentos") {
    const c = corpo ?? {};
    const data = String(c.data ?? "");
    const horario = String(c.horario ?? "");
    if (!c.servicoId === !c.pacoteId) throw new DemoErro(409, "Escolha um serviço ou um pacote.");
    if (diaFechado(data)) throw new DemoErro(409, "Não abrimos aos domingos e segundas. Escolha de terça a sábado.");
    if (!horariosPara(data).includes(horario)) throw new DemoErro(409, "Esse horário não está disponível nesse dia.");
    if (b.agendamentos.some((a) => a.data === data && a.horario === horario && a.status !== "CANCELADO")) {
      throw new DemoErro(409, "Alguém acabou de reservar esse horário. Escolha outro.");
    }
    let descricaoItem: string;
    let valor: number;
    if (c.servicoId) {
      const s = b.servicos.find((x) => x.id === Number(c.servicoId));
      if (!s || !s.ativo) throw new DemoErro(409, "Esse serviço não está mais disponível.");
      descricaoItem = s.nome;
      valor = s.preco;
    } else {
      const p = b.pacotes.find((x) => x.id === Number(c.pacoteId));
      if (!p || !vigente(p)) throw new DemoErro(409, "Essa promoção terminou.");
      descricaoItem = `Pacote ${p.nome}`;
      valor = p.precoPromocional;
    }
    const novo: Agendamento = {
      id: ++b.seq,
      nomeCliente: String(c.nomeCliente ?? "").trim(),
      telefone: String(c.telefone ?? ""),
      descricaoItem,
      valor,
      data,
      horario,
      observacoes: (c.observacoes as string | null) ?? null,
      status: "PENDENTE",
      criadoEm: new Date().toISOString().slice(0, 19),
    };
    b.agendamentos.push(novo);
    gravar(b);
    return responder(novo);
  }

  // ---------- Login ----------
  if (metodo === "POST" && rota === "/api/auth/login") {
    const c = corpo ?? {};
    if (c.usuario !== DEMO_USUARIO || c.senha !== DEMO_SENHA) throw new DemoErro(401, "Usuário ou senha incorretos.");
    return responder({ token: TOKEN, expiraEm: new Date(Date.now() + 8 * 3600_000).toISOString() });
  }
  if (metodo === "POST" && rota === "/api/auth/logout") return responder(undefined);

  // ---------- Painel ----------
  if (rota.startsWith("/api/admin/")) {
    if (token !== TOKEN) throw new DemoErro(401, "Sessão expirada. Entre de novo.");
    const id = Number(rota.split("/")[4]);
    const c = corpo ?? {};

    if (rota === "/api/admin/site" && metodo === "PUT") {
      b.site = { ...b.site, ...(c as Partial<SiteConfig>) };
      gravar(b);
      return responder(b.site);
    }

    if (rota === "/api/admin/servicos" && metodo === "GET") return responder(ordenarServicos(b.servicos));
    if (rota.startsWith("/api/admin/servicos")) {
      if (metodo === "DELETE") {
        if (b.pacotes.some((p) => p.servicos.some((s) => s.id === id))) {
          throw new DemoErro(409, "Este serviço faz parte de um pacote. Remova-o do pacote ou apenas desative o serviço.");
        }
        const nomeServico = b.servicos.find((s) => s.id === id)?.nome;
        if (b.agendamentos.some((a) => a.descricaoItem === nomeServico)) {
          throw new DemoErro(409, "Este serviço já tem agendamentos. Desative-o para tirá-lo do site sem perder o histórico.");
        }
        b.servicos = b.servicos.filter((s) => s.id !== id);
        gravar(b);
        return responder(undefined);
      }
      const campos: Record<string, string> = {};
      if (!String(c.nome ?? "").trim()) campos.nome = "Informe o nome do serviço";
      if (!(Number(c.preco) >= 0)) campos.preco = "O preço não pode ser negativo";
      const dur = Number(c.duracaoMinutos);
      if (!(dur >= 5 && dur <= 480)) campos.duracaoMinutos = "A duração deve ficar entre 5 e 480 minutos";
      if (Object.keys(campos).length) throw new DemoErro(400, "Revise os campos destacados.", campos);
      const s: Servico = {
        id: metodo === "POST" ? Math.max(0, ...b.servicos.map((x) => x.id)) + 1 : id,
        nome: String(c.nome).trim(),
        descricao: String(c.descricao ?? ""),
        preco: centavos(Number(c.preco)),
        duracaoMinutos: dur,
        destaque: Boolean(c.destaque),
        ativo: Boolean(c.ativo),
        ordem: Number(c.ordem) || 0,
      };
      b.servicos = metodo === "POST" ? [...b.servicos, s] : b.servicos.map((x) => (x.id === id ? s : x));
      // pacotes guardam uma cópia dos serviços: mantém os preços em dia
      b.pacotes = b.pacotes.map((p) => montarPacote({ ...p, servicos: p.servicos.map((x) => (x.id === s.id ? s : x)) }));
      gravar(b);
      return responder(s);
    }

    if (rota === "/api/admin/pacotes" && metodo === "GET") return responder(b.pacotes.map((p) => ({ ...p, vigente: vigente(p) })));
    if (rota.startsWith("/api/admin/pacotes")) {
      if (metodo === "DELETE") {
        b.pacotes = b.pacotes.filter((p) => p.id !== id);
        gravar(b);
        return responder(undefined);
      }
      const ids = (c.servicoIds as number[] | undefined) ?? [];
      const campos: Record<string, string> = {};
      if (!String(c.nome ?? "").trim()) campos.nome = "Informe o nome do pacote";
      if (ids.length < 2) campos.servicoIds = "Um pacote precisa de pelo menos 2 serviços";
      if (c.precoPromocional == null || Number(c.precoPromocional) < 0) campos.precoPromocional = "Informe o preço promocional";
      if (Object.keys(campos).length) throw new DemoErro(400, "Revise os campos destacados.", campos);
      const p = montarPacote({
        id: metodo === "POST" ? Math.max(0, ...b.pacotes.map((x) => x.id)) + 1 : id,
        nome: String(c.nome).trim(),
        descricao: String(c.descricao ?? ""),
        servicos: ids.map((sid) => b.servicos.find((s) => s.id === sid)).filter((s): s is Servico => !!s),
        precoPromocional: centavos(Number(c.precoPromocional)),
        dataInicio: (c.dataInicio as string | null) ?? null,
        dataFim: (c.dataFim as string | null) ?? null,
        ativo: Boolean(c.ativo),
      });
      b.pacotes = metodo === "POST" ? [...b.pacotes, p] : b.pacotes.map((x) => (x.id === id ? p : x));
      gravar(b);
      return responder(p);
    }

    if (rota === "/api/admin/agendamentos" && metodo === "GET") {
      return responder([...b.agendamentos].sort((x, y) => (y.data + y.horario).localeCompare(x.data + x.horario)));
    }
    if (rota.endsWith("/status") && metodo === "PATCH") {
      const a = b.agendamentos.find((x) => x.id === id);
      if (!a) throw new DemoErro(404, `Agendamento ${id} não encontrado.`);
      a.status = c.status as StatusAgendamento;
      gravar(b);
      return responder(a);
    }
  }

  throw new DemoErro(404, `Rota ${metodo} ${rota} não existe na demo.`);
}
