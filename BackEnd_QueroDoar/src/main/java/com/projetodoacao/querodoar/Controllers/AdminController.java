package com.projetodoacao.querodoar.Controllers;

import com.projetodoacao.querodoar.Dto.LoginDto;
import com.projetodoacao.querodoar.Dto.TokenDTO;
import com.projetodoacao.querodoar.Model.User;
import com.projetodoacao.querodoar.Repository.UserRepository;
import com.projetodoacao.querodoar.Service.TokenService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/logincolaborador")
public class AdminController {
    @Autowired
    TokenService tokenService;
    @Autowired
    UserRepository userRepository;
    @Autowired
    AuthenticationManager authenticationManager;

    @PostMapping("/loginAdm")
    public ResponseEntity login(@RequestBody LoginDto loginDto) {
        var token = new UsernamePasswordAuthenticationToken(loginDto.cpfCnpj(), loginDto.senha());
        var auth = authenticationManager.authenticate(token);

        var geracaoToken = this.tokenService.generateToken((User) auth.getPrincipal());


        return ResponseEntity.ok(new TokenDTO(geracaoToken));
    }
}
