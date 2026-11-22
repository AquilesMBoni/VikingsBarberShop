package br.com.vikings.barbershop.dto;

import br.com.vikings.barbershop.model.SiteConfig;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/** Dados do site trafegados entre front e back (leitura pública e edição no painel). */
public record SiteConfigDTO(
        @NotBlank(message = "Informe o nome da barbearia") @Size(max = 80) String nomeBarbearia,
        @Size(max = 140) String slogan,
        @NotBlank(message = "Informe o título principal") @Size(max = 120) String heroTitulo,
        @Size(max = 300) String heroSubtitulo,
        @Size(max = 500) String heroVideoUrl,
        @Size(max = 500) String heroPosterUrl,
        @Size(max = 120) String sobreTitulo,
        @Size(max = 2000) String sobreTexto,
        @Size(max = 160) String endereco,
        @Size(max = 80) String cidade,
        @Size(max = 12) String cep,
        @Size(max = 20) String telefone,
        @Pattern(regexp = "^$|^\\d{10,13}$", message = "WhatsApp: apenas números com DDI e DDD, ex.: 5519999999999")
        String whatsapp,
        @Email(message = "E-mail inválido") @Size(max = 120) String email,
        @Size(max = 300) String instagram,
        @Size(max = 300) String facebook,
        @Size(max = 80) String horarioSemana,
        @Size(max = 80) String horarioSabado,
        @Size(max = 80) String horarioFechado
) {
    public static SiteConfigDTO de(SiteConfig c) {
        return new SiteConfigDTO(
                c.getNomeBarbearia(), c.getSlogan(), c.getHeroTitulo(), c.getHeroSubtitulo(),
                c.getHeroVideoUrl(), c.getHeroPosterUrl(), c.getSobreTitulo(), c.getSobreTexto(),
                c.getEndereco(), c.getCidade(), c.getCep(), c.getTelefone(), c.getWhatsapp(),
                c.getEmail(), c.getInstagram(), c.getFacebook(),
                c.getHorarioSemana(), c.getHorarioSabado(), c.getHorarioFechado());
    }

    public void aplicarEm(SiteConfig c) {
        c.setNomeBarbearia(nomeBarbearia);
        c.setSlogan(slogan);
        c.setHeroTitulo(heroTitulo);
        c.setHeroSubtitulo(heroSubtitulo);
        c.setHeroVideoUrl(heroVideoUrl);
        c.setHeroPosterUrl(heroPosterUrl);
        c.setSobreTitulo(sobreTitulo);
        c.setSobreTexto(sobreTexto);
        c.setEndereco(endereco);
        c.setCidade(cidade);
        c.setCep(cep);
        c.setTelefone(telefone);
        c.setWhatsapp(whatsapp);
        c.setEmail(email);
        c.setInstagram(instagram);
        c.setFacebook(facebook);
        c.setHorarioSemana(horarioSemana);
        c.setHorarioSabado(horarioSabado);
        c.setHorarioFechado(horarioFechado);
    }
}
