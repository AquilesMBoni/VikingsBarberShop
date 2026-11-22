package br.com.vikings.barbershop.service;

import br.com.vikings.barbershop.dto.SiteConfigDTO;
import br.com.vikings.barbershop.exception.RecursoNaoEncontradoException;
import br.com.vikings.barbershop.model.SiteConfig;
import br.com.vikings.barbershop.repository.SiteConfigRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SiteConfigService {

    private final SiteConfigRepository repository;

    public SiteConfigService(SiteConfigRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public SiteConfigDTO buscar() {
        return SiteConfigDTO.de(carregar());
    }

    @Transactional
    public SiteConfigDTO atualizar(SiteConfigDTO dto) {
        SiteConfig config = carregar();
        dto.aplicarEm(config);
        return SiteConfigDTO.de(repository.save(config));
    }

    private SiteConfig carregar() {
        return repository.findById(SiteConfig.ID_UNICO)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Configuração do site não encontrada."));
    }
}
