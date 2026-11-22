"use client";

import { useEffect, useRef } from "react";

/**
 * A Yggdrasil fixa no fundo. Aparece no fim do topo, quando o vídeo some,
 * brilha forte por um instante e depois fica discreta atrás do conteúdo até o rodapé.
 * A imagem é ajustada pela altura da tela: em telas estreitas as laterais são cortadas.
 */
export default function FundoYggdrasil() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const hero = document.getElementById("inicio");
    if (!el) return;
    let quadro = 0;

    const atualizar = () => {
      quadro = 0;
      const vh = window.innerHeight;
      let opacidade = 0.16;
      let escala = 1;
      if (hero) {
        const r = hero.getBoundingClientRect();
        const percurso = r.height - vh;
        const p = percurso > 0 ? -r.top / percurso : 1;
        if (p < 0.7) {
          opacidade = 0;
        } else if (p <= 1) {
          // Surge enquanto o vídeo se apaga
          const t = (p - 0.7) / 0.3;
          opacidade = t * 0.85;
          escala = 1.25 - t * 0.25;
        } else {
          // Depois do topo, vai ficando discreta durante a primeira tela de conteúdo
          const depois = Math.min((-r.bottom + vh) / vh, 1);
          opacidade = 0.85 - depois * (0.85 - 0.16);
        }
      }
      el.style.opacity = opacidade.toFixed(3);
      el.style.transform = `scale(${escala.toFixed(3)})`;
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

  return <div className="fundo-yggdrasil" ref={ref} aria-hidden="true" />;
}
