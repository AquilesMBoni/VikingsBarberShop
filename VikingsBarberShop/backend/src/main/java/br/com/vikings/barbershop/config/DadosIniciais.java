package br.com.vikings.barbershop.config;

import br.com.vikings.barbershop.model.Pacote;
import br.com.vikings.barbershop.model.Servico;
import br.com.vikings.barbershop.model.SiteConfig;
import br.com.vikings.barbershop.repository.PacoteRepository;
import br.com.vikings.barbershop.repository.ServicoRepository;
import br.com.vikings.barbershop.repository.SiteConfigRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

/**
 * Popula o banco na primeira execução. Depois disso, tudo é editado pelo painel.
 * Para recomeçar do zero, pare a API e apague backend/data/vikings.db.
 */
@Component
public class DadosIniciais implements CommandLineRunner {

    private final SiteConfigRepository siteRepo;
    private final ServicoRepository servicoRepo;
    private final PacoteRepository pacoteRepo;

    public DadosIniciais(SiteConfigRepository siteRepo, ServicoRepository servicoRepo,
                         PacoteRepository pacoteRepo) {
        this.siteRepo = siteRepo;
        this.servicoRepo = servicoRepo;
        this.pacoteRepo = pacoteRepo;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (!siteRepo.existsById(SiteConfig.ID_UNICO)) {
            siteRepo.save(siteInicial());
        }
        if (servicoRepo.count() == 0) {
            Servico corte = servico("Corte viking", "Laterais na máquina ou tesoura, topo com volume e acabamento na navalha.", "50.00", 40, false, 1);
            Servico barba = servico("Barba de guerreiro", "Toalha quente, óleo, desenho preciso e navalha. Para barbas de qualquer tamanho.", "40.00", 30, true, 2);
            Servico trancas = servico("Tranças nórdicas", "Tranças laterais ou no topo, do jeito dos antigos navegadores.", "60.00", 45, false, 3);
            Servico sobrancelha = servico("Sobrancelha", "Limpeza e alinhamento na navalha.", "20.00", 15, false, 4);
            Servico hidratacao = servico("Hidratação de barba", "Máscara, vapor e balm para barba macia por mais tempo.", "35.00", 20, false, 5);
            servicoRepo.saveAll(List.of(corte, barba, trancas, sobrancelha, hidratacao));

            if (pacoteRepo.count() == 0) {
                pacoteRepo.save(pacote("Ritual do Jarl", "Corte e barba completos na mesma cadeira.", "75.00", corte, barba));
                pacoteRepo.save(pacote("Banquete de Valhalla", "Corte, barba, hidratação e sobrancelha. O tratamento completo.", "120.00", corte, barba, hidratacao, sobrancelha));
            }
        }
    }

    private SiteConfig siteInicial() {
        SiteConfig c = new SiteConfig();
        c.setNomeBarbearia("Vikings Barber Shop");
        c.setSlogan("Barbearia temática em Campinas");
        c.setHeroTitulo("Forjado na navalha");
        c.setHeroSubtitulo("Corte, barba e tranças com o cuidado de quem leva a tradição a sério. Escolha o horário e venha sentar no trono.");
        c.setHeroVideoUrl("/videos/hero.mp4");
        c.setHeroPosterUrl("https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1800&q=80");
        c.setSobreTitulo("Um salão de hidromel, só que com cadeiras de barbeiro");
        c.setSobreTexto("A Vikings Barber Shop nasceu para resgatar o espírito das antigas confrarias: um lugar onde estilo, tradição e boa conversa se encontram. Com uma atmosfera inspirada na cultura nórdica, oferecemos cortes, barbas e cuidados pensados para valorizar sua personalidade. Aqui, cada detalhe importa e cada cliente merece sair com um visual digno de sua própria saga.");
        c.setEndereco("Rua das Navalhas, 125 — Centro");
        c.setCidade("Campinas/SP");
        c.setCep("13010-000");
        c.setTelefone("(19) 4000-1234");
        c.setWhatsapp("5519000000000");
        c.setEmail("contato@vikingsbarber.example");
        c.setInstagram("https://www.instagram.com/");
        c.setFacebook("https://www.facebook.com/");
        c.setHorarioSemana("Terça a sexta, 09h às 19h");
        c.setHorarioSabado("Sábado, 09h às 17h");
        c.setHorarioFechado("Domingo e segunda: fechado");
        return c;
    }

    private static Servico servico(String nome, String descricao, String preco, int minutos,
                                   boolean destaque, int ordem) {
        Servico s = new Servico();
        s.setNome(nome);
        s.setDescricao(descricao);
        s.setPreco(new BigDecimal(preco));
        s.setDuracaoMinutos(minutos);
        s.setDestaque(destaque);
        s.setAtivo(true);
        s.setOrdem(ordem);
        return s;
    }

    private static Pacote pacote(String nome, String descricao, String preco, Servico... servicos) {
        Pacote p = new Pacote();
        p.setNome(nome);
        p.setDescricao(descricao);
        p.setPrecoPromocional(new BigDecimal(preco));
        p.setAtivo(true);
        p.getServicos().addAll(List.of(servicos));
        return p;
    }
}
