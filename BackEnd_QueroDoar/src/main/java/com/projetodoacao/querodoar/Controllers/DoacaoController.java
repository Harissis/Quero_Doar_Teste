package com.projetodoacao.querodoar.Controllers;

import com.projetodoacao.querodoar.Dto.DoacaoDto;
import com.projetodoacao.querodoar.Model.Doacao;
import com.projetodoacao.querodoar.Model.User;
import com.projetodoacao.querodoar.Repository.DoacaoRepository;
import com.projetodoacao.querodoar.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/doacoes")
public class DoacaoController {

    @Autowired
    private DoacaoRepository doacaoRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping
    public ResponseEntity<?> registrarDoacao(@RequestBody DoacaoDto dto) {


        var usuarioAutenticado = (User) SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getPrincipal();


        Doacao doacao = new Doacao();
        doacao.setItem(dto.item());
        doacao.setQuantidade(dto.quantidade());
        doacao.setDescricao(dto.descricao());
        doacao.setUsuario(usuarioAutenticado);


        doacaoRepository.save(doacao);

        return ResponseEntity.ok("Doação registrada com sucesso!");
    }
}
