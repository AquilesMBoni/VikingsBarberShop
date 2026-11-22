"use client";

import { useEffect, useRef, useState } from "react";
import { paraRuna } from "@/lib/runas";
import LetterFade from "./LetterFade";

type Props = {
  titulo: string;
  subtitulo: string;
  slogan: string;
  nome: string;
  videoUrl: string;
  posterUrl: string;
};

/**
 * Topo do site em três tempos, todos controlados pela rolagem:
 *
 * 1. O vídeo anda mais devagar que a página (parallax) e escurece.
 * 2. Os textos do topo voltam a ser runas neon, letra por letra.
 * 3. No centro, runas formam o nome da barbearia; o vídeo dá lugar
 *    à imagem da Yggdrasil, que fica no fundo até o fim do site.
 *
 * O progresso da rolagem (0 → 1) vira a variável CSS --p.
 */
export default function HeroYggdrasil({ titulo, subtitulo, slogan, nome, videoUrl, posterUrl }: Props) {
  const secaoRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFalhou, setVideoFalhou] = useState(!videoUrl);

  useEffect(() => {
    const secao = secaoRef.current;
    if (!secao) return;

    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)");
    const letrasTopo = Array.from(secao.querySelectorAll<HTMLElement>(".hero-texto .lf-char"));
    const letrasNome = Array.from(secao.querySelectorAll<HTMLElement>(".hero-nome-letra"));
    let quadro = 0;

    const atualizar = () => {
      quadro = 0;
      const r = secao.getBoundingClientRect();
      const percurso = r.height - window.innerHeight;
      const p = percurso > 0 ? Math.min(Math.max(-r.top / percurso, 0), 1) : 0;
      secao.style.setProperty("--p", p.toFixed(4));
      // Botões do topo deixam de ser clicáveis quando o texto já sumiu
      secao.classList.toggle("texto-oculto", p > 0.3);

      if (reduzir.matches) return;

      // 2. Textos do topo viram runas, da primeira à última letra
      const n = letrasTopo.length || 1;
      letrasTopo.forEach((el, i) => el.classList.toggle("is-runa", p > 0.03 + (i / n) * 0.28));

      // 3. Runas formam o nome da barbearia no centro
      const m = letrasNome.length || 1;
      letrasNome.forEach((el, i) => {
        const surge = 0.36 + (i / m) * 0.2;
        el.classList.toggle("is-runa", p > surge && p <= surge + 0.14);
        el.classList.toggle("is-letra", p > surge + 0.14);
      });

      // Pausa o vídeo quando ele já sumiu, para poupar bateria
      const v = videoRef.current;
      if (v) {
        if (p > 0.85 && !v.paused) v.pause();
        else if (p <= 0.85 && v.paused) v.play().catch(() => {});
      }
    };

    const aoRolar = () => {
      if (!quadro) quadro = requestAnimationFrame(atualizar);
    };

    atualizar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRolar);
    return () => {
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", aoRolar);
      if (quadro) cancelAnimationFrame(quadro);
    };
  }, []);

  return (
    <section className="hero" id="inicio" ref={secaoRef} aria-label="Apresentação">
      <div className="hero-palco">
        <div className="hero-video">
          {videoFalhou ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="hero-midia" src={posterUrl} alt="" />
          ) : (
            <video
              ref={videoRef}
              className="hero-midia"
              src={videoUrl}
              poster={posterUrl}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
              onError={() => setVideoFalhou(true)}
            />
          )}
          <div className="hero-veu" />
        </div>


        <div className="hero-texto">
          <LetterFade as="p" text={slogan} className="hero-slogan" variant="suave" imediato delay={150} />
          <LetterFade as="h1" text={titulo} className="hero-titulo" imediato delay={350} step={90} />
          <LetterFade
            as="p"
            text={subtitulo}
            className="hero-sub"
            variant="suave"
            imediato
            delay={1300}
            maxDuration={900}
          />
          <div className="hero-acoes">
            <a href="#agendamento" className="btn btn-latao">Agendar horário</a>
            <a href="#servicos" className="btn btn-linha">Ver serviços e preços</a>
          </div>
        </div>

        <div className="hero-nome" aria-hidden="true">
          <p className="hero-nome-titulo">
            {Array.from(nome).map((letra, i) =>
              letra === " " ? (
                " "
              ) : (
                <span key={i} className="hero-nome-letra" data-r={paraRuna(letra)}>
                  {letra}
                </span>
              ),
            )}
          </p>
          <p className="hero-nome-sub">O reino dos homens de barba</p>
        </div>

        <div className="hero-dica" aria-hidden="true">
          <span>Role para despertar a Yggdrasil</span>
          <i />
        </div>
      </div>
    </section>
  );
}
