package br.com.vikings.barbershop;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Ponto de entrada da API. No IntelliJ IDEA, clique no ▶ verde ao lado do método main.
 */
@SpringBootApplication
public class VikingsBarberApplication {

    public static void main(String[] args) {
        // O SQLite cria o arquivo do banco, mas não a pasta. Garantimos que ela exista.
        new java.io.File("data").mkdirs();
        SpringApplication.run(VikingsBarberApplication.class, args);
    }
}
