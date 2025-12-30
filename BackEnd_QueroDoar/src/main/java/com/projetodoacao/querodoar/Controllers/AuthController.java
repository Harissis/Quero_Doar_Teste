package com.projetodoacao.querodoar.Controllers;

import com.projetodoacao.querodoar.Dto.CadastroDto;
import com.projetodoacao.querodoar.Dto.LoginDto;
import com.projetodoacao.querodoar.Dto.TokenDTO;
import com.projetodoacao.querodoar.Model.User;
import com.projetodoacao.querodoar.Repository.UserRepository;
import com.projetodoacao.querodoar.Service.TokenService;
import jakarta.validation.constraints.Null;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/auth")
public class AuthController {
        @Autowired
        TokenService tokenService;
        @Autowired
        UserRepository userRepository;
        @Autowired
        AuthenticationManager authenticationManager;


    @PostMapping("/login")
    public ResponseEntity login(@RequestBody LoginDto loginDto) {
        var token = new UsernamePasswordAuthenticationToken(loginDto.cpfCnpj(), loginDto.senha());
        var auth = authenticationManager.authenticate(token);

        var geracaoToken = this.tokenService.generateToken((User) auth.getPrincipal());


        return ResponseEntity.ok(new TokenDTO(geracaoToken));
    }

    @PostMapping("/cadastro")
    public ResponseEntity register(@RequestBody CadastroDto cadastroDto) {
        if (this.userRepository.findByCpfCnpj(cadastroDto.cpfCnpj()) != null) return ResponseEntity.badRequest().build();
        String senhahash = new BCryptPasswordEncoder().encode(cadastroDto.senha());
        User newuser = new User();
        newuser.setSenha(senhahash);
        newuser.setEmail(cadastroDto.email());
        newuser.setEstado(cadastroDto.estado());
        newuser.setCpfCnpj(cadastroDto.cpfCnpj());
        newuser.setCep(cadastroDto.cep());
        newuser.setCidade(cadastroDto.cidade());
        newuser.setRole(cadastroDto.role());
        this.userRepository.save(newuser);

        return ResponseEntity.ok().build();
    }
}
