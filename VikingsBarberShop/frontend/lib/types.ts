export type SiteConfig = {
  nomeBarbearia: string;
  slogan: string;
  heroTitulo: string;
  heroSubtitulo: string;
  heroVideoUrl: string;
  heroPosterUrl: string;
  sobreTitulo: string;
  sobreTexto: string;
  endereco: string;
  cidade: string;
  cep: string;
  telefone: string;
  whatsapp: string;
  email: string;
  instagram: string;
  facebook: string;
  horarioSemana: string;
  horarioSabado: string;
  horarioFechado: string;
};

export type Servico = {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  duracaoMinutos: number;
  destaque: boolean;
  ativo: boolean;
  ordem: number;
};

export type Pacote = {
  id: number;
  nome: string;
  descricao: string;
  servicos: Servico[];
  precoOriginal: number;
  precoPromocional: number;
  economia: number;
  percentualDesconto: number;
  duracaoTotalMinutos: number;
  dataInicio: string | null;
  dataFim: string | null;
  ativo: boolean;
  vigente: boolean;
};

export type StatusAgendamento = "PENDENTE" | "CONFIRMADO" | "CONCLUIDO" | "CANCELADO";

export type Agendamento = {
  id: number;
  nomeCliente: string;
  telefone: string;
  descricaoItem: string;
  valor: number;
  data: string;
  horario: string;
  observacoes: string | null;
  status: StatusAgendamento;
  criadoEm: string;
};

export type HorarioDisponivel = { horario: string; disponivel: boolean };
