package br.com.vikings.barbershop.controller;

import br.com.vikings.barbershop.dto.AgendamentoRequest;
import br.com.vikings.barbershop.dto.AgendamentoResponse;
import br.com.vikings.barbershop.dto.HorarioDisponivel;
import br.com.vikings.barbershop.dto.PacoteResponse;
import br.com.vikings.barbershop.dto.ServicoResponse;
import br.com.vikings.barbershop.dto.SiteConfigDTO;
import br.com.vikings.barbershop.service.AgendamentoService;
import br.com.vikings.barbershop.service.PacoteService;
import br.com.vikings.barbershop.service.ServicoService;
import br.com.vikings.barbershop.service.SiteConfigService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;

/** Rotas abertas, consumidas pelo site público. */
@RestController
@RequestMapping("/api")
@Tag(name = "Site público", description = "Rotas abertas usadas pelo site")
public class PublicoController {

    private final SiteConfigService siteConfigService;
    private final ServicoService servicoService;
    private final PacoteService pacoteService;
    private final AgendamentoService agendamentoService;

    public PublicoController(SiteConfigService siteConfigService, ServicoService servicoService,
                             PacoteService pacoteService, AgendamentoService agendamentoService) {
        this.siteConfigService = siteConfigService;
        this.servicoService = servicoService;
        this.pacoteService = pacoteService;
        this.agendamentoService = agendamentoService;
    }

    @GetMapping("/site")
    public SiteConfigDTO site() {
        return siteConfigService.buscar();
    }

    @GetMapping("/servicos")
    public List<ServicoResponse> servicos() {
        return servicoService.listarAtivos();
    }

    @GetMapping("/pacotes")
    public List<PacoteResponse> pacotes() {
        return pacoteService.listarVigentes();
    }

    /** Ex.: GET /api/agendamentos/horarios?data=2026-11-24 */
    @GetMapping("/agendamentos/horarios")
    public List<HorarioDisponivel> horarios(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate data) {
        return agendamentoService.horariosDoDia(data);
    }

    @PostMapping("/agendamentos")
    @ResponseStatus(HttpStatus.CREATED)
    public AgendamentoResponse agendar(@Valid @RequestBody AgendamentoRequest request) {
        return agendamentoService.solicitar(request);
    }
}
