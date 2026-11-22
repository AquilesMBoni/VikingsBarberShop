package br.com.vikings.barbershop.repository;

import br.com.vikings.barbershop.model.SiteConfig;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SiteConfigRepository extends JpaRepository<SiteConfig, Long> {
}
