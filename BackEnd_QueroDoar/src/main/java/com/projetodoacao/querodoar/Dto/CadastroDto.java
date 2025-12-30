    package com.projetodoacao.querodoar.Dto;

    import com.projetodoacao.querodoar.Model.UserRole;

    public record CadastroDto(String nomeCompleto,
                              String email,
                              String senha,
                              String cpfCnpj,
                              String cep,
                              String estado,
                              String cidade,
                              UserRole role)
                        {
    }
