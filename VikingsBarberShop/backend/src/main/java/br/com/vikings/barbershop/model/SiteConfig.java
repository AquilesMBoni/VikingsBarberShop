package br.com.vikings.barbershop.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/**
 * Informações básicas do site. Existe uma única linha (id = 1),
 * editada pelo barbeiro no painel de administrador.
 */
@Entity
@Table(name = "site_config")
public class SiteConfig {

    public static final long ID_UNICO = 1L;

    @Id
    private Long id = ID_UNICO;

    private String nomeBarbearia;
    private String slogan;
    private String heroTitulo;
    private String heroSubtitulo;
    private String heroVideoUrl;
    private String heroPosterUrl;
    private String sobreTitulo;
    private String sobreTexto;
    private String endereco;
    private String cidade;
    private String cep;
    private String telefone;
    private String whatsapp;
    private String email;
    private String instagram;
    private String facebook;
    private String horarioSemana;
    private String horarioSabado;
    private String horarioFechado;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNomeBarbearia() { return nomeBarbearia; }
    public void setNomeBarbearia(String nomeBarbearia) { this.nomeBarbearia = nomeBarbearia; }
    public String getSlogan() { return slogan; }
    public void setSlogan(String slogan) { this.slogan = slogan; }
    public String getHeroTitulo() { return heroTitulo; }
    public void setHeroTitulo(String heroTitulo) { this.heroTitulo = heroTitulo; }
    public String getHeroSubtitulo() { return heroSubtitulo; }
    public void setHeroSubtitulo(String heroSubtitulo) { this.heroSubtitulo = heroSubtitulo; }
    public String getHeroVideoUrl() { return heroVideoUrl; }
    public void setHeroVideoUrl(String heroVideoUrl) { this.heroVideoUrl = heroVideoUrl; }
    public String getHeroPosterUrl() { return heroPosterUrl; }
    public void setHeroPosterUrl(String heroPosterUrl) { this.heroPosterUrl = heroPosterUrl; }
    public String getSobreTitulo() { return sobreTitulo; }
    public void setSobreTitulo(String sobreTitulo) { this.sobreTitulo = sobreTitulo; }
    public String getSobreTexto() { return sobreTexto; }
    public void setSobreTexto(String sobreTexto) { this.sobreTexto = sobreTexto; }
    public String getEndereco() { return endereco; }
    public void setEndereco(String endereco) { this.endereco = endereco; }
    public String getCidade() { return cidade; }
    public void setCidade(String cidade) { this.cidade = cidade; }
    public String getCep() { return cep; }
    public void setCep(String cep) { this.cep = cep; }
    public String getTelefone() { return telefone; }
    public void setTelefone(String telefone) { this.telefone = telefone; }
    public String getWhatsapp() { return whatsapp; }
    public void setWhatsapp(String whatsapp) { this.whatsapp = whatsapp; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getInstagram() { return instagram; }
    public void setInstagram(String instagram) { this.instagram = instagram; }
    public String getFacebook() { return facebook; }
    public void setFacebook(String facebook) { this.facebook = facebook; }
    public String getHorarioSemana() { return horarioSemana; }
    public void setHorarioSemana(String horarioSemana) { this.horarioSemana = horarioSemana; }
    public String getHorarioSabado() { return horarioSabado; }
    public void setHorarioSabado(String horarioSabado) { this.horarioSabado = horarioSabado; }
    public String getHorarioFechado() { return horarioFechado; }
    public void setHorarioFechado(String horarioFechado) { this.horarioFechado = horarioFechado; }
}
