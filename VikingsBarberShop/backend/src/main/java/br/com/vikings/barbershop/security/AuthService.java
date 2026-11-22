package br.com.vikings.barbershop.security;

import br.com.vikings.barbershop.dto.LoginResponse;
import br.com.vikings.barbershop.exception.NaoAutorizadoException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.Instant;
import java.util.Base64;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Autenticação simples do painel: um único usuário (o barbeiro), definido no
 * application.properties. O login gera um token aleatório guardado em memória.
 * Reiniciar a API desloga todo mundo — aceitável para um painel de uma pessoa só.
 */
@Service
public class AuthService {

    private final String usuario;
    private final String senha;
    private final Duration validade;
    private final SecureRandom random = new SecureRandom();
    private final Map<String, Instant> tokens = new ConcurrentHashMap<>();

    public AuthService(@Value("${vikings.admin.usuario}") String usuario,
                       @Value("${vikings.admin.senha}") String senha,
                       @Value("${vikings.admin.token-horas:8}") long horas) {
        this.usuario = usuario;
        this.senha = senha;
        this.validade = Duration.ofHours(horas);
    }

    public LoginResponse login(String usuarioInformado, String senhaInformada) {
        if (!igual(usuario, usuarioInformado) || !igual(senha, senhaInformada)) {
            throw new NaoAutorizadoException("Usuário ou senha incorretos.");
        }
        byte[] bytes = new byte[32];
        random.nextBytes(bytes);
        String token = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
        Instant expira = Instant.now().plus(validade);
        tokens.put(token, expira);
        return new LoginResponse(token, expira);
    }

    public boolean tokenValido(String token) {
        if (token == null) return false;
        Instant expira = tokens.get(token);
        if (expira == null) return false;
        if (Instant.now().isAfter(expira)) {
            tokens.remove(token);
            return false;
        }
        return true;
    }

    public void logout(String token) {
        if (token != null) tokens.remove(token);
    }

    /** Comparação em tempo constante, para não vazar informação pela demora da resposta. */
    private static boolean igual(String esperado, String informado) {
        if (informado == null) return false;
        return MessageDigest.isEqual(
                esperado.getBytes(StandardCharsets.UTF_8),
                informado.getBytes(StandardCharsets.UTF_8));
    }
}
