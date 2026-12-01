import { api } from "@/lib/api";
import { DEMO } from "@/lib/demo";
import { pacotesFallback, servicosFallback, siteFallback } from "@/lib/fallback";
import type { Pacote, Servico, SiteConfig } from "@/lib/types";
import PaginaDemo from "@/components/PaginaDemo";
import PaginaInicial from "@/components/PaginaInicial";

// Sempre busca os dados na hora: o que o barbeiro muda no painel aparece no próximo acesso.
export const dynamic = "force-dynamic";

async function carregar() {
  try {
    const [site, servicos, pacotes] = await Promise.all([
      api<SiteConfig>("/api/site", { cache: "no-store" }),
      api<Servico[]>("/api/servicos", { cache: "no-store" }),
      api<Pacote[]>("/api/pacotes", { cache: "no-store" }),
    ]);
    return { site, servicos, pacotes, offline: false };
  } catch {
    return { site: siteFallback, servicos: servicosFallback, pacotes: pacotesFallback, offline: true };
  }
}

export default async function Home() {
  // Modo demonstração: não há API; a página lê os dados simulados no navegador (veja lib/demo.ts)
  if (DEMO) return <PaginaDemo />;
  return <PaginaInicial {...await carregar()} />;
}
