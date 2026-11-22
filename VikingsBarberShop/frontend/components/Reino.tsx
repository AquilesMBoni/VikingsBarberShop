import LetterFade from "./LetterFade";

/**
 * Cabeçalho de seção inspirado nos livros de RPG nórdico:
 * o nome de um dos nove reinos em letra gótica, com uma linha em azul-gelo,
 * e uma palavra gigante na vertical, encostada na borda da tela.
 */
export default function Reino({ reino, frase, vertical }: { reino: string; frase: string; vertical?: string }) {
  return (
    <>
      <div className="reino">
        <LetterFade as="span" text={reino} className="reino-nome" step={60} />
        <LetterFade as="span" text={frase} className="reino-frase" variant="suave" delay={400} />
      </div>
      {vertical && (
        <span className="palavra-vertical" aria-hidden="true">
          {vertical}
        </span>
      )}
    </>
  );
}
