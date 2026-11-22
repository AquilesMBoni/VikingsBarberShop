package br.com.vikings.barbershop.dto;

import java.time.Instant;

public record LoginResponse(String token, Instant expiraEm) {}
