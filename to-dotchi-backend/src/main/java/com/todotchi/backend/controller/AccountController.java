package com.todotchi.backend.controller;

import com.todotchi.backend.dto.LoginResponseDto;
import com.todotchi.backend.entity.Account;
import com.todotchi.backend.service.AccountService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/account")
public class AccountController {
    private final AccountService service;

    public AccountController(AccountService service) {
        this.service = service;
    }

    /**
     * Handles user login via email.
     * <p>
     * If user with provided email does not exist, new account will be created.
     * Otherwise, existing user account will be returned.
     * Responds with a {@link LoginResponseDto} containing login-related information.
     *
     * @param body A map containing the key "mail" with the user's email address as the value.
     * @return A {@link ResponseEntity} containing the {@link LoginResponseDto} on success (HTTP 200),
     *         or an internal server error (HTTP 500) if an exception occurs.
     */
    @PostMapping("/login")
    public ResponseEntity<LoginResponseDto> login(@RequestBody Map<String, String> body) {
        String mail = body.get("mail");

        try {
            LoginResponseDto response = service.loginOrCreate(mail);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Returns the currently authenticated user (Account info).
     * Requires a valid JWT token.
     */
    @GetMapping("/me")
    public ResponseEntity<Account> getCurrentUser() {
        Account currentUser = (Account) SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getPrincipal();

        return ResponseEntity.ok(currentUser);
    }

    @PostMapping("/reset")
    public ResponseEntity<?> resetAccountData() {
        try {
            String mail = SecurityContextHolder.getContext().getAuthentication().getName();
            Account account = service.findByMail(mail);

            if (account == null) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Account not found to reset");
            }

            service.resetAccountData(account);

            return ResponseEntity.ok().body("Account data has been reset.");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error during reset.");
        }
    }


}

