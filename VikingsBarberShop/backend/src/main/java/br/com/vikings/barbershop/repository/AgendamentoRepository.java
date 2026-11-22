package br.com.vikings.barbershop.repository;

import br.com.vikings.barbershop.model.Agendamento;
import br.com.vikings.barbershop.model.StatusAgendamento;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface AgendamentoRepository extends JpaRepository<Agendamento, Long> {

    List<Agendamento> findAllByOrderByDataDescHorarioDesc();

    /** Horários já tomados em um dia (pedidos cancelados liberam o horário). */
    List<Agendamento> findByDataAndStatusNot(LocalDate data, StatusAgendamento status);

    boolean existsByDataAndHorarioAndStatusNot(LocalDate data, String horario, StatusAgendamento status);

    boolean existsByServico_Id(Long servicoId);

    boolean existsByPacote_Id(Long pacoteId);
}
