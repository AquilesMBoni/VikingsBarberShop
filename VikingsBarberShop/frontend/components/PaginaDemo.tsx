"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { pacotesFallback, servicosFallback, siteFallback } from "@/lib/fallback";
import type { Pacote, Servico, SiteConfig } from "@/lib/types";
import PaginaInicial from "./PaginaInicial";

/**
 * Página inicial no modo demonstração. Começa com o conteúdo de exemplo (igual ao HTML do servidor)
 * e depois lê o "banco" do navegador, para o que foi alterado no painel /admin aparecer no site.
 */
export default function PaginaDemo() {
  const [dados, setDados] = useState({ site: siteFallback, servicos: servicosFallback, pacotes: pacotesFallback });

  useEffect(() => {
    Promise.all([api<SiteConfig>("/api/site"), api<Servico[]>("/api/servicos"), api<Pacote[]>("/api/pacotes")])
      .then(([site, servicos, pacotes]) => setDados({ site, servicos, pacotes }))
      .catch(() => {});
  }, []);

  return <PaginaInicial {...dados} offline />;
}
