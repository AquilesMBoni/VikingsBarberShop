package br.com.vikings.barbershop.dto;

import br.com.vikings.barbershop.model.StatusAgendamento;
import jakarta.validation.constraints.NotNull;

public record StatusRequest(@NotNull(message = "Informe o status") StatusAgendamento status) {}
