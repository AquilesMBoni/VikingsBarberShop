package br.com.vikings.barbershop.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public record PacoteRequest(
        @NotBlank(message = "Informe o nome do pacote") @Size(max = 80) String nome,
        @Size(max = 400) String descricao,
        @NotNull(message = "Escolha os serviços do pacote")
        @Size(min = 2, message = "Um pacote precisa de pelo menos 2 serviços")
        List<Long> servicoIds,
        @NotNull(message = "Informe o preço promocional")
        @DecimalMin(value = "0.00", message = "O preço não pode ser negativo")
        @Digits(integer = 6, fraction = 2, message = "Use no máximo 2 casas decimais")
        BigDecimal precoPromocional,
        LocalDate dataInicio,
        LocalDate dataFim,
        boolean ativo
) {}
