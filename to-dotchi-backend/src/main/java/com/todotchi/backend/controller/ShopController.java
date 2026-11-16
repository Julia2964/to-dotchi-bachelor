package com.todotchi.backend.controller;

import com.todotchi.backend.entity.Shop;
import com.todotchi.backend.service.ShopService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import java.util.HashMap;
import java.util.Map;

import java.util.List;

@RestController
@RequestMapping("/api/shop")
public class ShopController {
    private final ShopService service;

    public ShopController(ShopService service) {this.service = service;}


    /**
     * Retrieves a list of items available in the shop, optionally filtered by category.
     *
     * @param category optional query parameter to filter the items by category
     * @return a list of Shop objects representing the items in the shop,
     *         or a 400 response with a JSON error if the category is invalid
     */
    @GetMapping("/item")
    public ResponseEntity<?> getItems(@RequestParam(required = false) String category) {
        if (category == null) {
            return ResponseEntity.ok(service.findAll());
        }
        try {
            Shop.Category parsedCategory = Shop.Category.valueOf(category);
            return ResponseEntity.ok(service.findByCategory(parsedCategory));
        } catch (IllegalArgumentException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Invalid category: " + category);
            return ResponseEntity.badRequest().body(error);
        }
    }
}
