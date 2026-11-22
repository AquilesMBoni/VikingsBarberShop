package br.com.vikings.barbershop.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public record ServicoRequest(
        @NotBlank(message = "Informe o nome do serviço") @Size(max = 80) String nome,
        @Size(max = 400) String descricao,
        @NotNull(message = "Informe o preço")
        @DecimalMin(value = "0.00", message = "O preço não pode ser negativo")
        @Digits(integer = 6, fraction = 2, message = "Use no máximo 2 casas decimais")
        BigDecimal preco,
        @NotNull(message = "Informe a duração")
        @Min(value = 5, message = "Duração mínima de 5 minutos")
        @Max(value = 480, message = "Duração máxima de 8 horas")
        Integer duracaoMinutos,
        boolean destaque,
        boolean ativo,
        int ordem
) {}
