package com.projetodoacao.querodoar.Repository;

import com.projetodoacao.querodoar.Model.Doacao;
import com.projetodoacao.querodoar.Model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DoacaoRepository extends JpaRepository<Doacao, Long> {
    List<Doacao> findByUsuario(User usuario);
}
