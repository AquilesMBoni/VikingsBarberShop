package br.com.vikings.barbershop.model;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

import java.time.LocalDateTime;

/** Mesmo princípio do LocalDateConverter, para data + hora. */
@Converter(autoApply = true)
public class LocalDateTimeConverter implements AttributeConverter<LocalDateTime, String> {

    @Override
    public String convertToDatabaseColumn(LocalDateTime valor) {
        return valor == null ? null : valor.toString();
    }

    @Override
    public LocalDateTime convertToEntityAttribute(String texto) {
        return (texto == null || texto.isBlank()) ? null : LocalDateTime.parse(texto);
    }
}
