"use client";

import { useCallback, useEffect, useState } from "react";
import { api, ApiError } from "@/lib/api";
import { limparSessao, lerToken, salvarSessao } from "@/lib/sessao";
import Login from "@/components/admin/Login";
import Painel from "@/components/admin/Painel";

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    setToken(lerToken());
    setPronto(true);
  }, []);

  const entrar = useCallback(async (usuario: string, senha: string) => {
    const resp = await api<{ token: string; expiraEm: string }>("/api/auth/login", {
      method: "POST",
      body: { usuario, senha },
    });
    salvarSessao(resp);
    setToken(resp.token);
  }, []);

  const sair = useCallback(async () => {
    if (token) await api("/api/auth/logout", { method: "POST", token }).catch(() => {});
    limparSessao();
    setToken(null);
  }, [token]);

  /** Chamado quando qualquer requisição volta 401 (token expirado). */
  const sessaoExpirada = useCallback((e: unknown) => {
    if (e instanceof ApiError && e.status === 401) {
      limparSessao();
      setToken(null);
      return true;
    }
    return false;
  }, []);

  if (!pronto) return null;
  return token ? <Painel token={token} onSair={sair} onExpirou={sessaoExpirada} /> : <Login onEntrar={entrar} />;
}
