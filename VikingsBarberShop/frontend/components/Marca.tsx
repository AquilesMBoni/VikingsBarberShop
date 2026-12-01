/** Monograma original: um "V" dentro de um escudo redondo com rebites. */
export default function Marca({ tamanho = 34 }: { tamanho?: number }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 40 40" aria-hidden="true" className="marca">
      <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" strokeWidth="0.75" opacity="0.6" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle
          key={a}
          // arredondado: servidor e navegador podem diferir na última casa e o React acusa erro de hidratação
          cx={(20 + 16.25 * Math.cos((a * Math.PI) / 180)).toFixed(3)}
          cy={(20 + 16.25 * Math.sin((a * Math.PI) / 180)).toFixed(3)}
          r="0.9"
          fill="currentColor"
        />
      ))}
      <path d="M12.5 13 L20 28 L27.5 13" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="miter" />
      <path d="M16 13 L20 21" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}
