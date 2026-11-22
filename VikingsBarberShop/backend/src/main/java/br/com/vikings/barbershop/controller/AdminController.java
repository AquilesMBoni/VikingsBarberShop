package br.com.vikings.barbershop.controller;

import br.com.vikings.barbershop.config.OpenApiConfig;
import br.com.vikings.barbershop.dto.AgendamentoResponse;
import br.com.vikings.barbershop.dto.PacoteRequest;
import br.com.vikings.barbershop.dto.PacoteResponse;
import br.com.vikings.barbershop.dto.ServicoRequest;
import br.com.vikings.barbershop.dto.ServicoResponse;
import br.com.vikings.barbershop.dto.SiteConfigDTO;
import br.com.vikings.barbershop.dto.StatusRequest;
import br.com.vikings.barbershop.service.AgendamentoService;
import br.com.vikings.barbershop.service.PacoteService;
import br.com.vikings.barbershop.service.ServicoService;
import br.com.vikings.barbershop.service.SiteConfigService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/** Rotas do painel do barbeiro. Todas exigem token (ver AdminInterceptor). */
@RestController
@RequestMapping("/api/admin")
@Tag(name = "Painel do barbeiro", description = "Exige login: use o botão Authorize")
@SecurityRequirement(name = OpenApiConfig.TOKEN)
public class AdminController {

    private final SiteConfigService siteConfigService;
    private final ServicoService servicoService;
    private final PacoteService pacoteService;
    private final AgendamentoService agendamentoService;

    public AdminController(SiteConfigService siteConfigService, ServicoService servicoService,
                           PacoteService pacoteService, AgendamentoService agendamentoService) {
        this.siteConfigService = siteConfigService;
        this.servicoService = servicoService;
        this.pacoteService = pacoteService;
        this.agendamentoService = agendamentoService;
    }

    // ---------- Informações do site ----------

    @PutMapping("/site")
    public SiteConfigDTO atualizarSite(@Valid @RequestBody SiteConfigDTO dto) {
        return siteConfigService.atualizar(dto);
    }

    // ---------- Serviços e preços ----------

    @GetMapping("/servicos")
    public List<ServicoResponse> listarServicos() {
        return servicoService.listarTodos();
    }

    @PostMapping("/servicos")
    @ResponseStatus(HttpStatus.CREATED)
    public ServicoResponse criarServico(@Valid @RequestBody ServicoRequest request) {
        return servicoService.criar(request);
    }

    @PutMapping("/servicos/{id}")
    public ServicoResponse atualizarServico(@PathVariable Long id, @Valid @RequestBody ServicoRequest request) {
        return servicoService.atualizar(id, request);
    }

    @DeleteMapping("/servicos/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluirServico(@PathVariable Long id) {
        servicoService.excluir(id);
    }

    // ---------- Pacotes promocionais ----------

    @GetMapping("/pacotes")
    public List<PacoteResponse> listarPacotes() {
        return pacoteService.listarTodos();
    }

    @PostMapping("/pacotes")
    @ResponseStatus(HttpStatus.CREATED)
    public PacoteResponse criarPacote(@Valid @RequestBody PacoteRequest request) {
        return pacoteService.criar(request);
    }

    @PutMapping("/pacotes/{id}")
    public PacoteResponse atualizarPacote(@PathVariable Long id, @Valid @RequestBody PacoteRequest request) {
        return pacoteService.atualizar(id, request);
    }

    @DeleteMapping("/pacotes/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluirPacote(@PathVariable Long id) {
        pacoteService.excluir(id);
    }

    // ---------- Agendamentos ----------

    @GetMapping("/agendamentos")
    public List<AgendamentoResponse> listarAgendamentos() {
        return agendamentoService.listarTodos();
    }

    @PatchMapping("/agendamentos/{id}/status")
    public AgendamentoResponse alterarStatus(@PathVariable Long id, @Valid @RequestBody StatusRequest request) {
        return agendamentoService.alterarStatus(id, request.status());
    }
}
