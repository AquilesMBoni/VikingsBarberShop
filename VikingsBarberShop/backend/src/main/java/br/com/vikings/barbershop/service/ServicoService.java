package br.com.vikings.barbershop.service;

import br.com.vikings.barbershop.dto.ServicoRequest;
import br.com.vikings.barbershop.dto.ServicoResponse;
import br.com.vikings.barbershop.exception.RecursoNaoEncontradoException;
import br.com.vikings.barbershop.exception.RegraNegocioException;
import br.com.vikings.barbershop.model.Servico;
import br.com.vikings.barbershop.repository.AgendamentoRepository;
import br.com.vikings.barbershop.repository.PacoteRepository;
import br.com.vikings.barbershop.repository.ServicoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ServicoService {

    private final ServicoRepository servicoRepository;
    private final PacoteRepository pacoteRepository;
    private final AgendamentoRepository agendamentoRepository;

    public ServicoService(ServicoRepository servicoRepository,
                          PacoteRepository pacoteRepository,
                          AgendamentoRepository agendamentoRepository) {
        this.servicoRepository = servicoRepository;
        this.pacoteRepository = pacoteRepository;
        this.agendamentoRepository = agendamentoRepository;
    }

    @Transactional(readOnly = true)
    public List<ServicoResponse> listarAtivos() {
        return servicoRepository.findByAtivoTrueOrderByOrdemAscIdAsc().stream()
                .map(ServicoResponse::de).toList();
    }

    @Transactional(readOnly = true)
    public List<ServicoResponse> listarTodos() {
        return servicoRepository.findAllByOrderByOrdemAscIdAsc().stream()
                .map(ServicoResponse::de).toList();
    }

    @Transactional
    public ServicoResponse criar(ServicoRequest req) {
        Servico servico = new Servico();
        preencher(servico, req);
        return ServicoResponse.de(servicoRepository.save(servico));
    }

    @Transactional
    public ServicoResponse atualizar(Long id, ServicoRequest req) {
        Servico servico = buscarEntidade(id);
        preencher(servico, req);
        return ServicoResponse.de(servicoRepository.save(servico));
    }

    @Transactional
    public void excluir(Long id) {
        Servico servico = buscarEntidade(id);
        if (pacoteRepository.existsByServicos_Id(id)) {
            throw new RegraNegocioException(
                    "Este serviço faz parte de um pacote. Remova-o do pacote ou apenas desative o serviço.");
        }
        if (agendamentoRepository.existsByServico_Id(id)) {
            throw new RegraNegocioException(
                    "Este serviço já tem agendamentos. Desative-o para tirá-lo do site sem perder o histórico.");
        }
        servicoRepository.delete(servico);
    }

    public Servico buscarEntidade(Long id) {
        return servicoRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Serviço " + id + " não encontrado."));
    }

    private void preencher(Servico s, ServicoRequest req) {
        s.setNome(req.nome().trim());
        s.setDescricao(req.descricao());
        s.setPreco(req.preco());
        s.setDuracaoMinutos(req.duracaoMinutos());
        s.setDestaque(req.destaque());
        s.setAtivo(req.ativo());
        s.setOrdem(req.ordem());
    }
}
