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

@RestController
@RequestMapping("/api/shop")
public class ShopController {
    private final ShopService service;

    public ShopController(ShopService service) {this.service = service;}


    /**
     * Retrieves a list of all items available in the shop.
     * If a category query parameter is given, only items of this category are returned.
     *
     * @param category optional shop category to filter the items by
     * @return a list of Shop objects representing the items in the shop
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
