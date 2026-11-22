import { api } from "@/lib/api";
import { pacotesFallback, servicosFallback, siteFallback } from "@/lib/fallback";
import type { Pacote, Servico, SiteConfig } from "@/lib/types";
import Agendamento from "@/components/Agendamento";
import Cabecalho from "@/components/Cabecalho";
import FundoYggdrasil from "@/components/FundoYggdrasil";
import HeroYggdrasil from "@/components/HeroYggdrasil";
import RunasNeon from "@/components/RunasNeon";
import Pacotes from "@/components/Pacotes";
import Servicos from "@/components/Servicos";
import { BotaoWhatsApp, Contato, Depoimentos, Galeria, Rodape, Sobre } from "@/components/Secoes";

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
  const { site, servicos, pacotes, offline } = await carregar();

  return (
    <>
      {offline && (
        <p className="aviso-offline" role="status">
          API desligada: mostrando conteúdo de exemplo. Rode o backend no IntelliJ para ver os dados reais.
        </p>
      )}
      <FundoYggdrasil />
      <RunasNeon />
      <Cabecalho nome={site.nomeBarbearia} />
      <main>
        <HeroYggdrasil
          nome={site.nomeBarbearia}
          titulo={site.heroTitulo}
          subtitulo={site.heroSubtitulo}
          slogan={site.slogan}
          videoUrl={site.heroVideoUrl}
          posterUrl={site.heroPosterUrl}
        />
        <Sobre site={site} />
        <Servicos servicos={servicos} />
        <Pacotes pacotes={pacotes} />
        <Galeria />
        <Depoimentos />
        <Agendamento servicos={servicos} pacotes={pacotes} site={site} />
        <Contato site={site} />
      </main>
      <Rodape site={site} />
      <BotaoWhatsApp numero={site.whatsapp} />
    </>
  );
}
