package br.com.vikings.barbershop.exception;

/** Lançada quando o pedido é válido no formato mas quebra uma regra da barbearia → HTTP 409. */
public class RegraNegocioException extends RuntimeException {
    public RegraNegocioException(String mensagem) {
        super(mensagem);
    }
}
