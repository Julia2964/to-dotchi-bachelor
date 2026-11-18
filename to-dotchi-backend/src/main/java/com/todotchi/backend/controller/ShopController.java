package com.todotchi.backend.controller;

import com.todotchi.backend.entity.Shop;
import com.todotchi.backend.service.ShopService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/shop")
public class ShopController {
    private final ShopService service;

    public ShopController(ShopService service) {this.service = service;}


    /**
     * Retrieves a list of all items available in the shop.
     * Optionally filters by category if provided.
     *
     * @param category optional category filter
     * @return a list of Shop objects representing the items in the shop
     */
    @GetMapping("/item")
    public ResponseEntity<List<Shop>> getItems(@RequestParam(required = false) String category) {
        if (category == null) {
            return ResponseEntity.ok(service.findAll());
        }
        
        try {
            Shop.Category categoryEnum = Shop.Category.valueOf(category);
            return ResponseEntity.ok(service.findByCategory(categoryEnum));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(null);
        }
    }
}
