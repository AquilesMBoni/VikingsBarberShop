package br.com.vikings.barbershop.model;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

import java.time.LocalDate;

/**
 * O SQLite não tem tipo DATE. Guardamos datas como texto ISO (2026-11-22),
 * que pode ser ordenado e comparado como string.
 */
@Converter(autoApply = true)
public class LocalDateConverter implements AttributeConverter<LocalDate, String> {

    @Override
    public String convertToDatabaseColumn(LocalDate data) {
        return data == null ? null : data.toString();
    }

    @Override
    public LocalDate convertToEntityAttribute(String texto) {
        return (texto == null || texto.isBlank()) ? null : LocalDate.parse(texto);
    }
}
