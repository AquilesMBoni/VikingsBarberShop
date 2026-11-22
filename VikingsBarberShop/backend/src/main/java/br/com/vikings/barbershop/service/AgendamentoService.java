package br.com.vikings.barbershop.service;

import br.com.vikings.barbershop.dto.AgendamentoRequest;
import br.com.vikings.barbershop.dto.AgendamentoResponse;
import br.com.vikings.barbershop.dto.HorarioDisponivel;
import br.com.vikings.barbershop.exception.RecursoNaoEncontradoException;
import br.com.vikings.barbershop.exception.RegraNegocioException;
import br.com.vikings.barbershop.model.Agendamento;
import br.com.vikings.barbershop.model.Pacote;
import br.com.vikings.barbershop.model.Servico;
import br.com.vikings.barbershop.model.StatusAgendamento;
import br.com.vikings.barbershop.repository.AgendamentoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class AgendamentoService {

    /** Horários oferecidos de terça a sexta (09h–19h). */
    private static final List<String> HORARIOS_SEMANA = List.of(
            "09:00", "10:00", "11:00", "13:30", "14:30", "15:30", "16:30", "17:30", "18:30");

    /** Sábado fecha às 17h. */
    private static final List<String> HORARIOS_SABADO = List.of(
            "09:00", "10:00", "11:00", "13:30", "14:30", "15:30");

    private final AgendamentoRepository repository;
    private final ServicoService servicoService;
    private final PacoteService pacoteService;

    public AgendamentoService(AgendamentoRepository repository,
                              ServicoService servicoService,
                              PacoteService pacoteService) {
        this.repository = repository;
        this.servicoService = servicoService;
        this.pacoteService = pacoteService;
    }

    public static boolean fechado(LocalDate data) {
        DayOfWeek dia = data.getDayOfWeek();
        return dia == DayOfWeek.SUNDAY || dia == DayOfWeek.MONDAY;
    }

    /** Lista os horários do dia, marcando os já ocupados e os que já passaram (se for hoje). */
    @Transactional(readOnly = true)
    public List<HorarioDisponivel> horariosDoDia(LocalDate data) {
        if (fechado(data) || data.isBefore(LocalDate.now())) {
            return List.of();
        }
        Set<String> ocupados = repository.findByDataAndStatusNot(data, StatusAgendamento.CANCELADO)
                .stream().map(Agendamento::getHorario).collect(Collectors.toSet());

        boolean hoje = data.equals(LocalDate.now());
        LocalTime agora = LocalTime.now();

        return horariosPara(data).stream()
                .map(h -> new HorarioDisponivel(h,
                        !ocupados.contains(h) && !(hoje && LocalTime.parse(h).isBefore(agora))))
                .toList();
    }

    @Transactional
    public AgendamentoResponse solicitar(AgendamentoRequest req) {
        boolean temServico = req.servicoId() != null;
        boolean temPacote = req.pacoteId() != null;
        if (temServico == temPacote) {
            throw new RegraNegocioException("Escolha um serviço ou um pacote.");
        }
        if (fechado(req.data())) {
            throw new RegraNegocioException("Não abrimos aos domingos e segundas. Escolha de terça a sábado.");
        }
        if (!horariosPara(req.data()).contains(req.horario())) {
            throw new RegraNegocioException("Esse horário não está disponível nesse dia.");
        }
        if (req.data().equals(LocalDate.now()) && LocalTime.parse(req.horario()).isBefore(LocalTime.now())) {
            throw new RegraNegocioException("Esse horário de hoje já passou. Escolha outro.");
        }
        if (repository.existsByDataAndHorarioAndStatusNot(req.data(), req.horario(), StatusAgendamento.CANCELADO)) {
            throw new RegraNegocioException("Alguém acabou de reservar esse horário. Escolha outro.");
        }

        Agendamento a = new Agendamento();
        a.setNomeCliente(req.nomeCliente().trim());
        a.setTelefone(req.telefone());
        a.setData(req.data());
        a.setHorario(req.horario());
        a.setObservacoes(req.observacoes());

        if (temServico) {
            Servico s = servicoService.buscarEntidade(req.servicoId());
            if (!s.isAtivo()) throw new RegraNegocioException("Esse serviço não está mais disponível.");
            a.setServico(s);
            a.setDescricaoItem(s.getNome());
            a.setValor(s.getPreco());
        } else {
            Pacote p = pacoteService.buscarEntidade(req.pacoteId());
            if (!p.isVigente(LocalDate.now())) throw new RegraNegocioException("Essa promoção terminou.");
            a.setPacote(p);
            a.setDescricaoItem("Pacote " + p.getNome());
            a.setValor(p.getPrecoPromocional());
        }
        return AgendamentoResponse.de(repository.save(a));
    }

    @Transactional(readOnly = true)
    public List<AgendamentoResponse> listarTodos() {
        return repository.findAllByOrderByDataDescHorarioDesc().stream()
                .map(AgendamentoResponse::de).toList();
    }

    @Transactional
    public AgendamentoResponse alterarStatus(Long id, StatusAgendamento status) {
        Agendamento a = repository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Agendamento " + id + " não encontrado."));
        a.setStatus(status);
        return AgendamentoResponse.de(repository.save(a));
    }

    private static List<String> horariosPara(LocalDate data) {
        return data.getDayOfWeek() == DayOfWeek.SATURDAY ? HORARIOS_SABADO : HORARIOS_SEMANA;
    }
}
