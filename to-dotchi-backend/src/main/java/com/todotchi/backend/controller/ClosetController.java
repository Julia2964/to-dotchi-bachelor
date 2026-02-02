package com.todotchi.backend.controller;

import com.todotchi.backend.dto.ClosetDto;
import com.todotchi.backend.entity.Account;
import com.todotchi.backend.entity.Closet;
import com.todotchi.backend.entity.Shop;
import com.todotchi.backend.repository.AccountRepository;
import com.todotchi.backend.service.ClosetService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/closet")
public class ClosetController {
    private final ClosetService service;
    private final AccountRepository repo;

    public ClosetController(ClosetService service, AccountRepository repo) {
        this.service = service;
        this.repo = repo;
    }

    /**
     * Adds an item to the current user's closet.
     *
     * @param request A DTO containing the item to be added.
     * @return HTTP 200 with the created Closet object if successful, or HTTP 400 with an error message if the item is already owned or invalid.
     */
    @PostMapping
    public ResponseEntity<?> addItemToCloset(@RequestBody ClosetDto request) {
        String mail = SecurityContextHolder.getContext().getAuthentication().getName();
        Account currentUser = repo.findByMail(mail)
                .orElseThrow(() -> new RuntimeException("Account not found"));

        Shop item = request.getItem();

        try {
            Closet closet = service.addItemToCloset(item, currentUser);
            return ResponseEntity.ok(closet);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }


    /**
     * Retrieves all closet items belonging to the currently authenticated user.
     *
     * @return HTTP 200 with a list of Closet items.
     */
    @GetMapping
    public ResponseEntity<List<Closet>> getClosetItemsForUser() {
        String mail = SecurityContextHolder.getContext().getAuthentication().getName();
        Account currentUser = repo.findByMail(mail)
                .orElseThrow(() -> new RuntimeException("Account not found"));

        List<Closet> closetItems = service.getClosetItemsForUser(currentUser);
        return ResponseEntity.ok(closetItems);
    }

}
