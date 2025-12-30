package com.projetodoacao.querodoar.Repository;
import com.projetodoacao.querodoar.Model.User;
import org.springframework.data.jpa.repository.JpaRepository;


public interface UserRepository extends JpaRepository<User, Long> {
    User findByCpfCnpj(String cpfCnpj);

}
