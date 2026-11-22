package br.com.vikings.barbershop.dto;

import br.com.vikings.barbershop.model.Agendamento;
import br.com.vikings.barbershop.model.StatusAgendamento;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record AgendamentoResponse(
        Long id,
        String nomeCliente,
        String telefone,
        String descricaoItem,
        BigDecimal valor,
        LocalDate data,
        String horario,
        String observacoes,
        StatusAgendamento status,
        LocalDateTime criadoEm
) {
    public static AgendamentoResponse de(Agendamento a) {
        return new AgendamentoResponse(a.getId(), a.getNomeCliente(), a.getTelefone(),
                a.getDescricaoItem(), a.getValor(), a.getData(), a.getHorario(),
                a.getObservacoes(), a.getStatus(), a.getCriadoEm());
    }
}
