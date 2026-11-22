const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export const formatarPreco = (valor: number) => moeda.format(Number(valor));

/** "2026-11-24" → "24/11/2026" sem problemas de fuso horário. */
export function formatarData(iso: string) {
  const [ano, mes, dia] = iso.slice(0, 10).split("-");
  return `${dia}/${mes}/${ano}`;
}

export function formatarDuracao(minutos: number) {
  if (minutos < 60) return `${minutos} min`;
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return m ? `${h}h${String(m).padStart(2, "0")}` : `${h}h`;
}

/** Data local de hoje no formato do <input type="date">. */
export function hojeISO(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Domingo (0) e segunda (1) a barbearia fica fechada. */
export function diaFechado(iso: string) {
  const [a, m, d] = iso.split("-").map(Number);
  const dia = new Date(a, m - 1, d).getDay();
  return dia === 0 || dia === 1;
}

/** Máscara progressiva: (19) 99999-9999 ou (19) 3333-4444. */
export function mascaraTelefone(valor: string) {
  const dig = valor.replace(/\D/g, "").slice(0, 11);
  if (!dig) return "";
  if (dig.length <= 2) return `(${dig}`;
  const ddd = dig.slice(0, 2);
  const num = dig.slice(2);
  const tam = num.length > 8 ? 5 : 4;
  if (num.length <= tam) return `(${ddd}) ${num}`;
  return `(${ddd}) ${num.slice(0, tam)}-${num.slice(tam, tam + 4)}`;
}

export const somenteDigitos = (v: string) => v.replace(/\D/g, "");
