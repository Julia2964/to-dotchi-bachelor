package com.todotchi.backend.security;


import com.todotchi.backend.entity.Account;
import com.todotchi.backend.service.AccountService;
import com.todotchi.backend.service.JwtService;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import javax.servlet.FilterChain;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.Collections;

/**
 * JwtAuthenticationFilter is a Spring Security filter that runs once per request.
 * It checks if the incoming HTTP request contains a valid JWT (JSON Web Token) in the Authorization header,
 * and if so, authenticates the user based on that token.
 */
@Component
class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final AccountService accountService;

    public JwtAuthenticationFilter(JwtService jwtService, AccountService accountService) {
        this.jwtService = jwtService;
        this.accountService = accountService;
    }

    /**
     * This method disables the filter for login requests and preflight (OPTIONS) requests,
     * allowing them to bypass security filtering.
     *
     * @param request     The HTTP request
     */
    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) throws ServletException {
        String path = request.getRequestURI();
        return path.equals("/api/account/login") || request.getMethod().equalsIgnoreCase("OPTIONS");
    }

    /**
     * The main filter method that is executed for every incoming HTTP request.
     *
     * @param request     The HTTP request
     * @param response    The HTTP response
     * @param filterChain The filter chain to continue processing
     * @throws ServletException
     * @throws IOException
     */
    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {

        String authHeader = request.getHeader("Authorization");
        String token;
        String mail;

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        token = authHeader.substring(7);

        if (!jwtService.validateToken(token)) {
            filterChain.doFilter(request, response);
            return;
        }

        mail = jwtService.extractMail(token);

        if (mail != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            Account account = accountService.findByMail(mail);

            if (account != null) {
                UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
                        mail,
                        null,
                        Collections.emptyList()
                );
                authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                SecurityContextHolder.getContext().setAuthentication(authToken);
            }
        }

        filterChain.doFilter(request, response);
    }
}
