package com.projetodoacao.querodoar.Model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "doacoes")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class Doacao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String item;
    private Integer quantidade;
    private String descricao;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "usuario_id")
    private User usuario;         // 🔗 Relacionamento com o usuário que fez a doação
}
