package br.com.vikings.barbershop.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Configuração do Swagger (springdoc-openapi).
 * Acesse http://localhost:8080/swagger-ui.html com a API rodando.
 */
@Configuration
public class OpenApiConfig {

    /** Nome do esquema de segurança usado nas rotas do painel. */
    public static final String TOKEN = "token";

    @Bean
    public OpenAPI vikingsOpenApi() {
        return new OpenAPI()
                .info(new Info()
                        .title("Vikings Barber Shop API")
                        .version("1.0.0")
                        .description("""
                                API da barbearia: serviços, pacotes promocionais, agendamentos e informações do site.

                                Para testar as rotas do painel: chame POST /api/auth/login, copie o token
                                da resposta, clique em Authorize e cole o token."""))
                .components(new Components().addSecuritySchemes(TOKEN, new SecurityScheme()
                        .type(SecurityScheme.Type.HTTP)
                        .scheme("bearer")
                        .description("Token devolvido por POST /api/auth/login")));
    }
}
