package br.com.vikings.barbershop.repository;

import br.com.vikings.barbershop.model.Pacote;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PacoteRepository extends JpaRepository<Pacote, Long> {

    List<Pacote> findAllByOrderByIdAsc();

    List<Pacote> findByAtivoTrueOrderByIdAsc();

    /** Usado para impedir a exclusão de um serviço que faz parte de algum pacote. */
    boolean existsByServicos_Id(Long servicoId);
}
