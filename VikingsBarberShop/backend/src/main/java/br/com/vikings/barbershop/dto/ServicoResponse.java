package br.com.vikings.barbershop.dto;

import br.com.vikings.barbershop.model.Servico;

import java.math.BigDecimal;

public record ServicoResponse(
        Long id,
        String nome,
        String descricao,
        BigDecimal preco,
        Integer duracaoMinutos,
        boolean destaque,
        boolean ativo,
        int ordem
) {
    public static ServicoResponse de(Servico s) {
        return new ServicoResponse(s.getId(), s.getNome(), s.getDescricao(), s.getPreco(),
                s.getDuracaoMinutos(), s.isDestaque(), s.isAtivo(), s.getOrdem());
    }
}
