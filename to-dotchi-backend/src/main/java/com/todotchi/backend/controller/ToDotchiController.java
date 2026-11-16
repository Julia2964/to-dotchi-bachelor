package com.todotchi.backend.controller;

import com.todotchi.backend.dto.OutfitDto;
import com.todotchi.backend.dto.ToDotchiDto;
import com.todotchi.backend.entity.Account;
import com.todotchi.backend.entity.Shop;
import com.todotchi.backend.entity.ToDotchi;
import com.todotchi.backend.initializer.DataInitializer;
import com.todotchi.backend.repository.ToDotchiRepository;
import com.todotchi.backend.service.ToDotchiService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import com.todotchi.backend.service.AccountService;
import java.time.LocalDateTime;
import java.util.Map;
import java.util.logging.Logger;

/**
 * REST Controller for managing ToDotchi-related actions
 * Provides endpoints for retrieving ToDotchi data and performing actions.
 */
@RestController
@RequestMapping("/api/todotchi")
public class ToDotchiController {
    private final ToDotchiRepository toDotchiRepository;
    private final ToDotchiService service;
    private final AccountService accountService;
    private static final Logger logger = Logger.getLogger(ToDotchiController.class.getName());


    /**
     * Constructs a new ToDotchiController with given service
     * @param service service handling ToDotchi logic
     */
    public ToDotchiController(ToDotchiRepository toDotchiRepository, ToDotchiService service, AccountService accountService){
        this.toDotchiRepository = toDotchiRepository;
        this.service = service;
        this.accountService = accountService;
    }

    /**
     * Retrieves the ToDotchi belonging to the given Account ID.
     *
     * @param accountId the ID of the Account whose ToDotchi is requested
     * @return a ToDotchiDto containing the ToDotchi's data
     * @throws RuntimeException if the Account or ToDotchi is not found
     */
    @GetMapping("/{accountId}")
    public ToDotchiDto getToDotchiByAccountId(@PathVariable int accountId) {
        logger.info("Received Account ID: " + accountId);

        Account account = accountService.getById(accountId);
        if (account == null) {
            throw new RuntimeException("Account not found");
        }

        ToDotchi toDotchi = toDotchiRepository.findByOwner(account)
                .orElseThrow(() -> new RuntimeException("ToDotchi not found for account"));

        int hunger = service.getCurrentHunger(toDotchi);
        int thirst = service.getCurrentThirst(toDotchi);
        int happiness = service.getCurrentHappiness(toDotchi);
        int smartness = service.getCurrentSmartness(toDotchi);
        int sport = service.getCurrentSport(toDotchi);

        ToDotchiDto dto = new ToDotchiDto(
                toDotchi.getName(),
                hunger,
                thirst,
                happiness,
                smartness,
                sport,
                toDotchi.getOwner().getId(),
                toDotchi.getCoins()
        );

        if (toDotchi.getHat() != null) {
            dto.setHatId(toDotchi.getHat().getId());
        }
        if (toDotchi.getShirt() != null) {
            dto.setShirtId(toDotchi.getShirt().getId());
        }
        if (toDotchi.getTrousers() != null) {
            dto.setTrousersId(toDotchi.getTrousers().getId());
        }

        return dto;
    }


    /**
     * Feeds ToDotchi by updating its last meal timestamp
     *
     * @param id ToDotchi ID
     * @return HTTP 200 OK if operation successful
     */
    @PostMapping("/{id}/food")
    public ResponseEntity<String> food(@PathVariable int id, @RequestBody Shop item){
        logger.info("received Item: " + item);
        String mail = SecurityContextHolder.getContext().getAuthentication().getName();
        ToDotchi toDotchi = service.getById(id, mail);
        try {
            service.feed(item, toDotchi);
            return ResponseEntity.ok("{\"message\":\"Feeding successful\"}");
        }catch (IllegalArgumentException e){
                return ResponseEntity.badRequest().body(e.getMessage());
            }
    }

    /**
     * Gives a drink to ToDotchi by updating its last drink timestamp
     * @param id ToDotchi ID
     * @return HTTP 200 OK if operation successful
     */
    @PostMapping("/{id}/drinks")
    public ResponseEntity<String> drinks(@PathVariable int id, @RequestBody Shop item) {
        logger.info("received Item: " + item);
        String mail = SecurityContextHolder.getContext().getAuthentication().getName();
        ToDotchi toDotchi = service.getById(id, mail);
        try {
            service.drink(item, toDotchi);
            return ResponseEntity.ok("{\"message\":\"Drinking successful\"}");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }


    /**
     * Gives a happiness to ToDotchi by updating its last had fun timestamp
     * @param id ToDotchi ID
     * @return HTTP 200 OK if operation successful
     */
    @PostMapping("/{id}/toys")
    public ResponseEntity<String> toys(@PathVariable int id, @RequestBody Shop item) {
        logger.info("received Item: " + item);
        String mail = SecurityContextHolder.getContext().getAuthentication().getName();
        ToDotchi toDotchi = service.getById(id, mail);
        try {
            service.fun(item, toDotchi);
            return ResponseEntity.ok("{\"message\":\"Fun successful\"}");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }


    /**
     * Gives smartness to ToDotchi by updating its last learn timestamp
     * @param id ToDotchi ID
     * @return HTTP 200 OK if operation successful
     */
    @PostMapping("/{id}/study")
    public ResponseEntity<String> study(@PathVariable int id, @RequestBody Shop item) {
        logger.info("received Item: " + item);
        String mail = SecurityContextHolder.getContext().getAuthentication().getName();
        ToDotchi toDotchi = service.getById(id, mail);
        try {
            service.learn(item, toDotchi);
            return ResponseEntity.ok("{\"message\":\"Learning successful\"}");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }


    /**
     * Gives sportyness to ToDotchi by updating its last sport timestamp
     * @param id ToDotchi ID
     * @return HTTP 200 OK if operation successful
     */
    @PostMapping("/{id}/sport")
    public ResponseEntity<String> sport(@PathVariable int id, @RequestBody Shop item) {
        logger.info("received Item: " + item);
        String mail = SecurityContextHolder.getContext().getAuthentication().getName();
        ToDotchi toDotchi = service.getById(id, mail);
        try {
            service.sport(item, toDotchi);
            return ResponseEntity.ok("{\"message\":\"Sport successful\"}");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }


    /**
     * Creates new ToDotchi for a given account.
     * Expects {@link ToDotchiDto} with ToDotchi name and account ID.
     * If account exists, new ToDotchi is created with timestamps set to now.
     *
     * @param dto data needed to create ToDotchi (name and accountId)
     * @return 201 Created if successful, 404 if account not found, 500 on server error
     */
    @PostMapping("/create")
    public ResponseEntity<?> createToDotchi(@RequestBody ToDotchiDto dto) {
        try {
            String mail = SecurityContextHolder.getContext().getAuthentication().getName();
            Account account = accountService.findByMail(mail);
            if (account == null) {
                return ResponseEntity.status(404).body("Account not found");
            }

            ToDotchi toDotchi = new ToDotchi();
            toDotchi.setName(dto.getName());
            toDotchi.setOwner(account);
            toDotchi.setLastMeal(LocalDateTime.now());
            toDotchi.setLastDrink(LocalDateTime.now());
            toDotchi.setLastFun(LocalDateTime.now());
            toDotchi.setLastLearn(LocalDateTime.now());
            toDotchi.setLastSport(LocalDateTime.now());

            toDotchi = service.save(toDotchi);
            logger.info("Saved ToDotchi with id: " + toDotchi.getId());

            return ResponseEntity.status(201).build();
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Server error: " + e.getMessage());
        }
    }

    /**
     * Looks up ToDotchi with given ID. If it exists, it will be deleted.
     * Otherwise, returns a 404 Not Found response.
     *
     * @param id ID of the ToDotchi to delete
     * @return 200 OK if deleted,404 Not Found if no such ToDotchi exists
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteToDotchi(@PathVariable int id) {
        String mail = SecurityContextHolder.getContext().getAuthentication().getName();
        ToDotchi toDotchi = service.getById(id, mail);
        if (toDotchi != null) {
            service.delete(toDotchi);
            return ResponseEntity.ok().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/{id}/outfit")
    public ResponseEntity<ToDotchiDto> updateOutfit(
            @PathVariable int id,
            @RequestBody OutfitDto outfitDto
    ) {
        String mail = SecurityContextHolder.getContext().getAuthentication().getName();
        ToDotchi updated = service.updateOutfit(id, outfitDto.getHatId(), outfitDto.getShirtId(), outfitDto.getTrousersId(), mail);
        ToDotchiDto dto = service.toDto(updated);
        return ResponseEntity.ok(dto);
    }

    /**
     * Renames the ToDotchi belonging to the given Account ID.
     * Expects a JSON body with the new name. The name is trimmed before saving.
     * Returns 400 with a JSON error response if the name is empty or longer
     * than 20 characters.
     *
     * @param id the ID of the Account whose ToDotchi is renamed
     * @param body JSON body containing the new name
     * @return the updated ToDotchiDto, or 400 with a JSON error response
     */
    @PutMapping("/{id}/name")
    public ResponseEntity<?> renameToDotchi(@PathVariable int id, @RequestBody Map<String, String> body) {
        logger.info("Received rename request for account ID: " + id);
        try {
            Account account = accountService.getById(id);
            if (account == null) {
                throw new IllegalArgumentException("Account not found");
            }
            ToDotchi toDotchi = toDotchiRepository.findByOwner(account)
                    .orElseThrow(() -> new IllegalArgumentException("ToDotchi not found for account"));

            ToDotchi updated = service.renameToDotchi(toDotchi, body.get("name"));
            return ResponseEntity.ok(service.toDto(updated));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body("{\"error\":\"" + e.getMessage() + "\"}");
        }
    }
}
