package br.com.vikings.barbershop.exception;

/** Login inválido ou token ausente/expirado → HTTP 401. */
public class NaoAutorizadoException extends RuntimeException {
    public NaoAutorizadoException(String mensagem) {
        super(mensagem);
    }
}
