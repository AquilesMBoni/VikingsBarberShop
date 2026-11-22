import type { Pacote, Servico, SiteConfig } from "./types";

// Conteúdo usado só quando a API está desligada, para o site não quebrar no desenvolvimento.
export const siteFallback: SiteConfig = {
  nomeBarbearia: "Vikings Barber Shop",
  slogan: "Barbearia temática em Campinas",
  heroTitulo: "Forjado na navalha",
  heroSubtitulo:
    "Corte, barba e tranças com o cuidado de quem leva a tradição a sério. Escolha o horário e venha sentar no trono.",
  heroVideoUrl: "/videos/hero.mp4",
  heroPosterUrl:
    "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1800&q=80",
  sobreTitulo: "Um salão de hidromel, só que com cadeiras de barbeiro",
  sobreTexto:
    "A Vikings Barber Shop nasceu para resgatar o espírito das antigas confrarias: um lugar onde estilo, tradição e boa conversa se encontram. Com uma atmosfera inspirada na cultura nórdica, oferecemos cortes, barbas e cuidados pensados para valorizar sua personalidade. Aqui, cada detalhe importa e cada cliente merece sair com um visual digno de sua própria saga.",
  endereco: "Rua das Navalhas, 125 — Centro",
  cidade: "Campinas/SP",
  cep: "13010-000",
  telefone: "(19) 4000-1234",
  whatsapp: "5519000000000",
  email: "contato@vikingsbarber.example",
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
  horarioSemana: "Terça a sexta, 09h às 19h",
  horarioSabado: "Sábado, 09h às 17h",
  horarioFechado: "Domingo e segunda: fechado",
};

const s = (id: number, nome: string, descricao: string, preco: number, duracaoMinutos: number, destaque = false): Servico => ({
  id, nome, descricao, preco, duracaoMinutos, destaque, ativo: true, ordem: id,
});

export const servicosFallback: Servico[] = [
  s(1, "Corte viking", "Laterais na máquina ou tesoura, topo com volume e acabamento na navalha.", 50, 40),
  s(2, "Barba de guerreiro", "Toalha quente, óleo, desenho preciso e navalha. Para barbas de qualquer tamanho.", 40, 30, true),
  s(3, "Tranças nórdicas", "Tranças laterais ou no topo, do jeito dos antigos navegadores.", 60, 45),
  s(4, "Sobrancelha", "Limpeza e alinhamento na navalha.", 20, 15),
  s(5, "Hidratação de barba", "Máscara, vapor e balm para barba macia por mais tempo.", 35, 20),
];

export const pacotesFallback: Pacote[] = [
  {
    id: 1, nome: "Ritual do Jarl", descricao: "Corte e barba completos na mesma cadeira.",
    servicos: [servicosFallback[0], servicosFallback[1]], precoOriginal: 90, precoPromocional: 75,
    economia: 15, percentualDesconto: 17, duracaoTotalMinutos: 70, dataInicio: null, dataFim: null, ativo: true, vigente: true,
  },
  {
    id: 2, nome: "Banquete de Valhalla", descricao: "Corte, barba, hidratação e sobrancelha. O tratamento completo.",
    servicos: [servicosFallback[0], servicosFallback[1], servicosFallback[4], servicosFallback[3]], precoOriginal: 145,
    precoPromocional: 120, economia: 25, percentualDesconto: 17, duracaoTotalMinutos: 105, dataInicio: null, dataFim: null, ativo: true, vigente: true,
  },
];
