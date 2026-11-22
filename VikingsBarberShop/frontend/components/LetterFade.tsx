"use client";

import { createElement, useEffect, useRef, type CSSProperties, type ElementType } from "react";
import { paraRuna } from "@/lib/runas";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Atraso antes da primeira letra, em ms. */
  delay?: number;
  /** Intervalo entre letras, em ms. Textos longos são acelerados automaticamente. */
  step?: number;
  /** Tempo máximo para o texto inteiro aparecer, em ms. */
  maxDuration?: number;
  /** "forte" = runa neon grande (títulos); "suave" = transição curta (parágrafos). */
  variant?: "forte" | "suave";
  /** Anima ao carregar a página, sem esperar entrar na tela (usado no topo). */
  imediato?: boolean;
};

/**
 * Letter Fade-in com runas: cada letra surge primeiro como uma runa em neon azul
 * e, em seguida, se transforma na letra latina correspondente.
 *
 * Cada <span class="lf-char"> guarda a runa em data-r. O CSS mostra a runa no
 * ::before e anima a cor da letra de transparente para a cor normal.
 * Leitores de tela recebem o texto inteiro (sr-only); as letras soltas ficam ocultas para eles.
 */
export default function LetterFade({
  text,
  as = "span",
  className,
  delay = 0,
  step = 38,
  maxDuration = 1200,
  variant = "forte",
  imediato = false,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (imediato || !("IntersectionObserver" in window)) {
      requestAnimationFrame(() => el.classList.add("lf-in"));
      return;
    }
    const obs = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          el.classList.add("lf-in");
          obs.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -5% 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [imediato]);

  const totalLetras = text.replace(/\s/g, "").length || 1;
  const passo = Math.min(step, maxDuration / totalLetras);
  let indice = 0;

  const palavras = text.split(/(\s+)/).map((parte, i) => {
    if (/^\s+$/.test(parte)) return " ";
    return (
      <span className="lf-word" key={i}>
        {Array.from(parte).map((letra, j) => {
          const estilo = { "--i": indice++ } as CSSProperties;
          return (
            <span className="lf-char" data-r={paraRuna(letra)} style={estilo} key={j}>
              {letra}
            </span>
          );
        })}
      </span>
    );
  });

  const estiloRaiz = { "--lf-delay": `${delay}ms`, "--lf-step": `${passo}ms` } as CSSProperties;

  return createElement(
    as,
    { ref, className: `lf lf-${variant} ${className ?? ""}`.trim(), style: estiloRaiz },
    <span className="sr-only">{text}</span>,
    <span aria-hidden="true">{palavras}</span>,
  );
}
