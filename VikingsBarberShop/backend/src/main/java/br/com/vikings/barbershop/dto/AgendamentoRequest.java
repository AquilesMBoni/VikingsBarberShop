package br.com.vikings.barbershop.dto;

import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

/** Pedido enviado pelo formulário do site. Informe servicoId OU pacoteId. */
public record AgendamentoRequest(
        @NotBlank(message = "Informe seu nome")
        @Size(min = 3, max = 80, message = "O nome deve ter entre 3 e 80 caracteres")
        String nomeCliente,
        @NotBlank(message = "Informe seu WhatsApp")
        @Pattern(regexp = "^\\(\\d{2}\\) \\d{4,5}-\\d{4}$", message = "Telefone no formato (19) 99999-9999")
        String telefone,
        Long servicoId,
        Long pacoteId,
        @NotNull(message = "Escolha a data")
        @FutureOrPresent(message = "A data não pode estar no passado")
        LocalDate data,
        @NotBlank(message = "Escolha o horário")
        @Pattern(regexp = "^\\d{2}:\\d{2}$", message = "Horário inválido")
        String horario,
        @Size(max = 500) String observacoes
) {}
