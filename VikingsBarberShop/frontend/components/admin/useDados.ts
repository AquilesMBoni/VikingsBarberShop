"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";

/** Carrega uma lista do painel e permite recarregar depois de salvar. */
export function useDados<T>(caminho: string, token: string, onExpirou: (e: unknown) => boolean) {
  const [dados, setDados] = useState<T | null>(null);
  const [erro, setErro] = useState("");

  const recarregar = useCallback(async () => {
    try {
      setErro("");
      setDados(await api<T>(caminho, { token, cache: "no-store" }));
    } catch (e) {
      if (!onExpirou(e)) setErro((e as Error).message);
    }
  }, [caminho, token, onExpirou]);

  useEffect(() => {
    recarregar();
  }, [recarregar]);

  return { dados, setDados, erro, recarregar };
}
