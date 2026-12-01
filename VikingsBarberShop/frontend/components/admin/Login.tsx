"use client";

import { useState, type FormEvent } from "react";
import Marca from "../Marca";
import LetterFade from "../LetterFade";
import { DEMO, DEMO_SENHA, DEMO_USUARIO } from "@/lib/demo";

export default function Login({ onEntrar }: { onEntrar: (u: string, s: string) => Promise<void> }) {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setErro("");
    setEnviando(true);
    try {
      await onEntrar(usuario, senha);
    } catch (err) {
      setErro((err as Error).message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="adm-login">
      <form className="adm-login-caixa" onSubmit={enviar}>
        <Marca tamanho={48} />
        <LetterFade as="h1" text="Área do barbeiro" imediato />
        <p>Entre para alterar preços, promoções e as informações do site.</p>

        <label htmlFor="usuario">Usuário</label>
        <input id="usuario" autoComplete="username" value={usuario} onChange={(e) => setUsuario(e.target.value)} required />

        <label htmlFor="senha">Senha</label>
        <input
          id="senha"
          type="password"
          autoComplete="current-password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />

        {DEMO && (
          <p className="adm-demo">
            Demo: usuário <strong>{DEMO_USUARIO}</strong>, senha <strong>{DEMO_SENHA}</strong>.{" "}
            <button type="button" onClick={() => { setUsuario(DEMO_USUARIO); setSenha(DEMO_SENHA); }}>
              Preencher
            </button>
            <br />
            As alterações ficam só neste navegador.
          </p>
        )}

        {erro && (
          <p className="adm-erro" role="alert">
            {erro}
          </p>
        )}

        <button className="btn btn-latao btn-cheio" disabled={enviando}>
          {enviando ? "Entrando…" : "Entrar"}
        </button>
        <a href="/" className="adm-voltar">Voltar para o site</a>
      </form>
    </main>
  );
}
