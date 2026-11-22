// Ponte simples entre os botões "Agendar" dos cards e o formulário de agendamento.
export type Selecao = { tipo: "servico" | "pacote"; id: number };

const EVENTO = "vikings:selecionar";

export function selecionarParaAgendar(selecao: Selecao) {
  window.dispatchEvent(new CustomEvent<Selecao>(EVENTO, { detail: selecao }));
  document.getElementById("agendamento")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function aoSelecionar(callback: (s: Selecao) => void) {
  const handler = (e: Event) => callback((e as CustomEvent<Selecao>).detail);
  window.addEventListener(EVENTO, handler);
  return () => window.removeEventListener(EVENTO, handler);
}
