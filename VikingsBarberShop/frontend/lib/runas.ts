// Transliteração simples do alfabeto latino para o Futhark Antigo (runas vikings).
// Cada letra vira a runa de som mais próximo; números e pontuação ficam como estão.

const MAPA: Record<string, string> = {
  a: "ᚨ", b: "ᛒ", c: "ᚲ", d: "ᛞ", e: "ᛖ", f: "ᚠ", g: "ᚷ", h: "ᚺ", i: "ᛁ",
  j: "ᛃ", k: "ᚲ", l: "ᛚ", m: "ᛗ", n: "ᚾ", o: "ᛟ", p: "ᛈ", q: "ᚲ", r: "ᚱ",
  s: "ᛊ", t: "ᛏ", u: "ᚢ", v: "ᚹ", w: "ᚹ", x: "ᛉ", y: "ᛃ", z: "ᛉ", ç: "ᛊ",
};

/** Todas as runas, usadas nas runas neon que flutuam pela página. */
export const FUTHARK = "ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ";

export function paraRuna(letra: string): string {
  const base = letra.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  return MAPA[base] ?? letra;
}
