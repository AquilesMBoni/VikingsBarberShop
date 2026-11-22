package br.com.vikings.barbershop.service;

import br.com.vikings.barbershop.dto.PacoteRequest;
import br.com.vikings.barbershop.dto.PacoteResponse;
import br.com.vikings.barbershop.exception.RecursoNaoEncontradoException;
import br.com.vikings.barbershop.exception.RegraNegocioException;
import br.com.vikings.barbershop.model.Pacote;
import br.com.vikings.barbershop.model.Servico;
import br.com.vikings.barbershop.repository.AgendamentoRepository;
import br.com.vikings.barbershop.repository.PacoteRepository;
import br.com.vikings.barbershop.repository.ServicoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.LinkedHashSet;
import java.util.List;

@Service
public class PacoteService {

    private final PacoteRepository pacoteRepository;
    private final ServicoRepository servicoRepository;
    private final AgendamentoRepository agendamentoRepository;

    public PacoteService(PacoteRepository pacoteRepository,
                         ServicoRepository servicoRepository,
                         AgendamentoRepository agendamentoRepository) {
        this.pacoteRepository = pacoteRepository;
        this.servicoRepository = servicoRepository;
        this.agendamentoRepository = agendamentoRepository;
    }

    /** Pacotes que aparecem no site: ativos e dentro da validade. */
    @Transactional(readOnly = true)
    public List<PacoteResponse> listarVigentes() {
        LocalDate hoje = LocalDate.now();
        return pacoteRepository.findByAtivoTrueOrderByIdAsc().stream()
                .filter(p -> p.isVigente(hoje))
                .map(PacoteResponse::de)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<PacoteResponse> listarTodos() {
        return pacoteRepository.findAllByOrderByIdAsc().stream()
                .map(PacoteResponse::de).toList();
    }

    @Transactional
    public PacoteResponse criar(PacoteRequest req) {
        Pacote pacote = new Pacote();
        preencher(pacote, req);
        return PacoteResponse.de(pacoteRepository.save(pacote));
    }

    @Transactional
    public PacoteResponse atualizar(Long id, PacoteRequest req) {
        Pacote pacote = buscarEntidade(id);
        preencher(pacote, req);
        return PacoteResponse.de(pacoteRepository.save(pacote));
    }

    @Transactional
    public void excluir(Long id) {
        Pacote pacote = buscarEntidade(id);
        if (agendamentoRepository.existsByPacote_Id(id)) {
            throw new RegraNegocioException(
                    "Este pacote já tem agendamentos. Desative-o para tirá-lo do site sem perder o histórico.");
        }
        pacoteRepository.delete(pacote);
    }

    public Pacote buscarEntidade(Long id) {
        return pacoteRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Pacote " + id + " não encontrado."));
    }

    private void preencher(Pacote p, PacoteRequest req) {
        if (req.dataInicio() != null && req.dataFim() != null && req.dataFim().isBefore(req.dataInicio())) {
            throw new RegraNegocioException("A data final da promoção precisa ser depois da data inicial.");
        }

        List<Servico> servicos = servicoRepository.findAllById(req.servicoIds());
        if (servicos.size() != new LinkedHashSet<>(req.servicoIds()).size()) {
            throw new RegraNegocioException("Algum serviço escolhido não existe mais. Recarregue a página.");
        }

        p.setNome(req.nome().trim());
        p.setDescricao(req.descricao());
        p.setPrecoPromocional(req.precoPromocional());
        p.setDataInicio(req.dataInicio());
        p.setDataFim(req.dataFim());
        p.setAtivo(req.ativo());
        p.getServicos().clear();
        p.getServicos().addAll(servicos);

        if (p.getPrecoPromocional().compareTo(p.getPrecoOriginal()) >= 0) {
            throw new RegraNegocioException(String.format(
                    "O preço promocional precisa ser menor que a soma dos serviços (R$ %.2f).",
                    p.getPrecoOriginal()));
        }
    }
}
