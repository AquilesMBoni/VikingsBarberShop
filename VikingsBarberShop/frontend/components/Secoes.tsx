import type { SiteConfig } from "@/lib/types";
import LetterFade from "./LetterFade";
import Marca from "./Marca";
import Reino from "./Reino";

export function Sobre({ site }: { site: SiteConfig }) {
  return (
    <section className="secao sobre" id="sobre">
      <div className="conteiner sobre-grade">
        <figure className="sobre-foto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1100&q=80"
            alt="Barbeiro finalizando um corte na cadeira"
            loading="lazy"
          />
        </figure>
        <div>
          <Reino reino="Em Midgard" frase="O reino dos homens" />
          <LetterFade as="h2" text={site.sobreTitulo} className="titulo-secao" />
          <LetterFade as="p" variant="suave" className="texto-secao" text={site.sobreTexto} maxDuration={1600} />
          <a href="#agendamento" className="link-latao">Reservar um horário</a>
        </div>
      </div>
    </section>
  );
}

const fotos = [
  { src: "/img/trancas-nordicas.webp", alt: "Barbeiro fazendo tranças nórdicas com anéis de metal em um cliente" },
  { src: "/img/ferramentas.webp", alt: "Máquinas, tesouras, pente e pomada com runas sobre uma pedra de ardósia" },
  { src: "https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=900&q=80", alt: "Navalhas, pentes e tesouras sobre a bancada" },
];

export function Galeria() {
  return (
    <section className="secao secao-ferro" id="galeria">
      <div className="conteiner">
        <Reino reino="Jötunheim" frase="Onde trabalham os gigantes" />
        <LetterFade as="h2" text="Dentro do salão" className="titulo-secao" />
        <div className="galeria">
          {fotos.map((f) => (
            <figure key={f.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.src} alt={f.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const depoimentos = [
  { texto: "Saí com a barba que eu tentava fazer sozinho há anos. Toalha quente, conversa boa e zero pressa.", autor: "Rafael M." },
  { texto: "As tranças laterais ficaram exatamente como na foto que mostrei. Já marquei a próxima.", autor: "Felipe C." },
  { texto: "Ambiente bonito, pontual e o preço é o que está no site. Virei cliente.", autor: "Bruno A." },
];

export function Depoimentos() {
  return (
    <section className="secao" id="depoimentos">
      <div className="conteiner">
        <Reino reino="Sagas" frase="Contadas por quem já passou por aqui" />
        <LetterFade as="h2" text="O que dizem nossos guerreiros" className="titulo-secao" />
        <div className="depoimentos">
          {depoimentos.map((d) => (
            <figure key={d.autor} className="depoimento">
              <LetterFade as="blockquote" variant="suave" text={`“${d.texto}”`} />
              <figcaption>{d.autor}</figcaption>
            </figure>
          ))}
        </div>
        <p className="nota">Depoimentos fictícios, para demonstração do layout.</p>
      </div>
    </section>
  );
}

export function Contato({ site }: { site: SiteConfig }) {
  return (
    <section className="secao secao-ferro" id="contato">
      <div className="conteiner">
        <Reino reino="Yggdrasil" frase="Onde todos os caminhos se encontram" />
        <LetterFade as="h2" text="Onde ancorar" className="titulo-secao" />
        <div className="contato">
          <div>
            <h3><i className="fa-solid fa-location-dot" aria-hidden="true" /> Endereço</h3>
            <p>
              {site.endereco}
              <br />
              {site.cidade} {site.cep && `· CEP ${site.cep}`}
            </p>
          </div>
          <div>
            <h3><i className="fa-solid fa-clock" aria-hidden="true" /> Funcionamento</h3>
            <p>
              {site.horarioSemana}
              <br />
              {site.horarioSabado}
              <br />
              {site.horarioFechado}
            </p>
          </div>
          <div>
            <h3><i className="fa-solid fa-comments" aria-hidden="true" /> Fale com a gente</h3>
            <p>
              {site.telefone}
              <br />
              {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
            </p>
            <p className="contato-redes">
              {site.instagram && (
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <i className="fa-brands fa-instagram" aria-hidden="true" />
                </a>
              )}
              {site.facebook && (
                <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <i className="fa-brands fa-facebook-f" aria-hidden="true" />
                </a>
              )}
              {site.whatsapp && (
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <i className="fa-brands fa-whatsapp" aria-hidden="true" />
                </a>
              )}
              {site.email && (
                <a href={`mailto:${site.email}`} aria-label="E-mail">
                  <i className="fa-solid fa-envelope" aria-hidden="true" />
                </a>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Rodape({ site }: { site: SiteConfig }) {
  return (
    <footer className="rodape">
      <div className="conteiner rodape-linha">
        <a href="#inicio" className="cabecalho-marca">
          <Marca tamanho={28} />
          <span>{site.nomeBarbearia}</span>
        </a>
        <p>© {new Date().getFullYear()} {site.nomeBarbearia}. Projeto de portfólio.</p>
        <a href="/admin" className="rodape-admin">Área do barbeiro</a>
      </div>
    </footer>
  );
}

export function BotaoWhatsApp({ numero }: { numero: string }) {
  if (!numero) return null;
  return (
    <a className="whats" href={`https://wa.me/${numero}`} target="_blank" rel="noopener noreferrer" aria-label="Conversar no WhatsApp">
      <i className="fa-brands fa-whatsapp" aria-hidden="true" />
    </a>
  );
}
