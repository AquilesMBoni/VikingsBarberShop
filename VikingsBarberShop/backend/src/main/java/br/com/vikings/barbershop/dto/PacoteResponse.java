package br.com.vikings.barbershop.dto;

import br.com.vikings.barbershop.model.Pacote;
import br.com.vikings.barbershop.model.Servico;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.List;

public record PacoteResponse(
        Long id,
        String nome,
        String descricao,
        List<ServicoResponse> servicos,
        BigDecimal precoOriginal,
        BigDecimal precoPromocional,
        BigDecimal economia,
        int percentualDesconto,
        int duracaoTotalMinutos,
        LocalDate dataInicio,
        LocalDate dataFim,
        boolean ativo,
        boolean vigente
) {
    public static PacoteResponse de(Pacote p) {
        BigDecimal original = p.getPrecoOriginal();
        BigDecimal economia = original.subtract(p.getPrecoPromocional()).max(BigDecimal.ZERO);
        int percentual = original.signum() == 0 ? 0
                : economia.multiply(BigDecimal.valueOf(100))
                          .divide(original, 0, RoundingMode.HALF_UP)
                          .intValue();
        int duracao = p.getServicos().stream()
                .mapToInt(Servico::getDuracaoMinutos)
                .sum();

        return new PacoteResponse(
                p.getId(), p.getNome(), p.getDescricao(),
                p.getServicos().stream().map(ServicoResponse::de).toList(),
                original, p.getPrecoPromocional(), economia, percentual, duracao,
                p.getDataInicio(), p.getDataFim(), p.isAtivo(), p.isVigente(LocalDate.now()));
    }
}
