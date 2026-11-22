// Guarda o token do painel no navegador (válido até a hora devolvida pela API).
const CHAVE = "vikings.admin.sessao";

type Sessao = { token: string; expiraEm: string };

export function lerToken(): string | null {
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (!bruto) return null;
    const s = JSON.parse(bruto) as Sessao;
    if (new Date(s.expiraEm).getTime() < Date.now()) {
      localStorage.removeItem(CHAVE);
      return null;
    }
    return s.token;
  } catch {
    return null;
  }
}

export function salvarSessao(s: Sessao) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(s));
  } catch {
    /* navegador sem armazenamento: o token vale só enquanto a aba estiver aberta */
  }
}

export function limparSessao() {
  try {
    localStorage.removeItem(CHAVE);
  } catch {
    /* ignora */
  }
}
