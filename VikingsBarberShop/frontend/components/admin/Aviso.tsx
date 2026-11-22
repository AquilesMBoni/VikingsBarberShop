"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";

type Tipo = "ok" | "erro";
type AvisoCtx = (mensagem: string, tipo?: Tipo) => void;

const Contexto = createContext<AvisoCtx>(() => {});

/** Mensagem rápida no canto da tela: "Preço salvo", "Pacote excluído"... */
export function AvisoProvider({ children }: { children: ReactNode }) {
  const [aviso, setAviso] = useState<{ mensagem: string; tipo: Tipo } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const mostrar = useCallback<AvisoCtx>((mensagem, tipo = "ok") => {
    clearTimeout(timer.current);
    setAviso({ mensagem, tipo });
    timer.current = setTimeout(() => setAviso(null), tipo === "erro" ? 6000 : 3000);
  }, []);

  return (
    <Contexto.Provider value={mostrar}>
      {children}
      <div className="adm-aviso-area" role="status" aria-live="polite">
        {aviso && <p className={`adm-aviso adm-aviso-${aviso.tipo}`}>{aviso.mensagem}</p>}
      </div>
    </Contexto.Provider>
  );
}

export const useAviso = () => useContext(Contexto);
