"use client";

import { useEffect, useRef } from "react";
import { FUTHARK } from "@/lib/runas";

// Posições fixas (sem Math.random) para o HTML do servidor e do navegador serem iguais.
// As runas ficam nas margens da tela, longe do texto.
const RUNAS = Array.from({ length: 22 }, (_, i) => {
  const lado = i % 2 === 0;
  const x = lado ? 2 + ((i * 37) % 13) : 85 + ((i * 53) % 12);
  return {
    runa: FUTHARK[(i * 7) % FUTHARK.length],
    x,
    y: (i * 61) % 100,
    tamanho: 1.4 + ((i * 29) % 10) / 4,
    velocidade: 0.15 + ((i * 17) % 10) / 18,
  };
});

/**
 * Runas em neon azul que sobem pelas laterais enquanto a página rola.
 * Quanto mais rápido se rola, mais forte o brilho; paradas, elas quase somem.
 */
export default function RunasNeon() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const camada = ref.current;
    if (!camada || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const itens = Array.from(camada.children) as HTMLElement[];

    let ultimoY = window.scrollY;
    let energia = 0;
    let quadro = 0;

    const animar = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      energia = Math.min(1, energia * 0.92 + Math.abs(y - ultimoY) / 140);
      ultimoY = y;

      itens.forEach((el, i) => {
        const r = RUNAS[i];
        const faixa = vh + 160;
        const pos = ((((r.y / 100) * faixa - y * r.velocidade) % faixa) + faixa) % faixa - 80;
        el.style.transform = `translate3d(0, ${pos.toFixed(1)}px, 0) rotate(${(y * r.velocidade * 0.05).toFixed(1)}deg)`;
      });
      camada.style.setProperty("--energia", energia.toFixed(3));

      quadro = energia > 0.005 ? requestAnimationFrame(animar) : 0;
    };

    const aoRolar = () => {
      if (!quadro) quadro = requestAnimationFrame(animar);
    };
    animar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => {
      window.removeEventListener("scroll", aoRolar);
      if (quadro) cancelAnimationFrame(quadro);
    };
  }, []);

  return (
    <div className="runas-neon" ref={ref} aria-hidden="true">
      {RUNAS.map((r, i) => (
        <span key={i} style={{ left: `${r.x}%`, fontSize: `${r.tamanho}rem`, transform: `translate3d(0, ${r.y}vh, 0)` }}>
          {r.runa}
        </span>
      ))}
    </div>
  );
}
