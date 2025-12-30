package com.projetodoacao.querodoar.Controllers;

import com.projetodoacao.querodoar.Dto.DoacaoResponse;
import com.projetodoacao.querodoar.Model.Doacao;
import com.projetodoacao.querodoar.Repository.DoacaoRepository;
import com.projetodoacao.querodoar.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin/doacao")
@PreAuthorize("hasRole('ADMIN')")
public class AdminDoacoesController {

    @Autowired
    private DoacaoRepository doacaoRepository;

    @Autowired
    private UserRepository userRepository;


    @GetMapping
    public ResponseEntity<List<DoacaoResponse>> listarTodas() {

        var lista = doacaoRepository.findAll()
                .stream()
                .map(d -> new DoacaoResponse(
                        d.getId(),
                        d.getItem(),
                        d.getQuantidade(),
                        d.getDescricao(),
                        d.getUsuario().getCpfCnpj(),
                        d.getUsuario().getNomeCompleto()
                ))
                .toList();

        return ResponseEntity.ok(lista);
    }


    @GetMapping("/buscar/{cpf}")
    public ResponseEntity<List<DoacaoResponse>> buscarPorCpf(@PathVariable String cpf) {

        var user = userRepository.findByCpfCnpj(cpf);

        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        var lista = doacaoRepository.findByUsuario(user)
                .stream()
                .map(d -> new DoacaoResponse(
                        d.getId(),
                        d.getItem(),
                        d.getQuantidade(),
                        d.getDescricao(),
                        d.getUsuario().getCpfCnpj(),
                        d.getUsuario().getNomeCompleto()
                ))
                .toList();

        return ResponseEntity.ok(lista);
    }


    @PutMapping("/{id}")
    public ResponseEntity<?> atualizarDoacao(@PathVariable Long id, @RequestBody Doacao novaDoacao) {

        return doacaoRepository.findById(id)
                .map(doacao -> {
                    doacao.setDescricao(novaDoacao.getDescricao());
                    doacao.setItem(novaDoacao.getItem());
                    doacao.setQuantidade(novaDoacao.getQuantidade());
                    doacaoRepository.save(doacao);
                    return ResponseEntity.ok("Doação atualizada com sucesso!");
                })
                .orElse(ResponseEntity.notFound().build());
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletarDoacao(@PathVariable Long id) {

        if (!doacaoRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        doacaoRepository.deleteById(id);

        return ResponseEntity.ok("Doação deletada com sucesso!");
    }
}
