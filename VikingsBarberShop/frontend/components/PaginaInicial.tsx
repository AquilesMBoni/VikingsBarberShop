import { DEMO } from "@/lib/demo";
import type { Pacote, Servico, SiteConfig } from "@/lib/types";
import Agendamento from "@/components/Agendamento";
import Cabecalho from "@/components/Cabecalho";
import FundoYggdrasil from "@/components/FundoYggdrasil";
import HeroYggdrasil from "@/components/HeroYggdrasil";
import RunasNeon from "@/components/RunasNeon";
import Pacotes from "@/components/Pacotes";
import Servicos from "@/components/Servicos";
import { BotaoWhatsApp, Contato, Depoimentos, Galeria, Rodape, Sobre } from "@/components/Secoes";

type Props = { site: SiteConfig; servicos: Servico[]; pacotes: Pacote[]; offline: boolean };

/** Conteúdo da página inicial. Usado pelo servidor (com a API) e pela demo (dados do navegador). */
export default function PaginaInicial({ site, servicos, pacotes, offline }: Props) {
  return (
    <>
      {DEMO ? (
        <p className="aviso-demo">
          Demo de portfólio · agendamento simulado no navegador. Painel do barbeiro em <a href="/admin">/admin</a>.
        </p>
      ) : offline && (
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
