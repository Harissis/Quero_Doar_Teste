package com.projetodoacao.querodoar.Service;

import com.projetodoacao.querodoar.Repository.UserRepository;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class SecurityFilter extends OncePerRequestFilter {

    @Autowired
    TokenService tokenService;

    @Autowired
    UserRepository userRepository;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws ServletException, IOException {

        
        System.out.println("================================");
        System.out.println("AUTH HEADER: " + request.getHeader("Authorization"));

        String token = recoverToken(request);
        System.out.println("TOKEN (raw): " + token);

        String cpfCnpj = token != null ? tokenService.validateToken(token) : null;
        System.out.println("CPF/CNPJ DO TOKEN: '" + cpfCnpj + "'");
        System.out.println("================================");

       
        if (token != null) {
            if (cpfCnpj != null && !cpfCnpj.isEmpty()) {

                UserDetails user = userRepository.findByCpfCnpj(cpfCnpj);

                if (user != null) {
                    UsernamePasswordAuthenticationToken auth =
                            new UsernamePasswordAuthenticationToken(
                                    user,
                                    null,
                                    user.getAuthorities()
                            );

                    SecurityContextHolder.getContext().setAuthentication(auth);
                }
            }
        }

        filterChain.doFilter(request, response);
    }

    private String recoverToken(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return null;
        }

        return authHeader.replace("Bearer ", "");
    }
}
