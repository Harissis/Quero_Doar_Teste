package com.projetodoacao.querodoar.Dto;

public record DoacaoResponse(
        Long id,
        String item,
        Integer quantidade,
        String descricao,
        String usuarioCpf,
        String usuarioNome
) {}
