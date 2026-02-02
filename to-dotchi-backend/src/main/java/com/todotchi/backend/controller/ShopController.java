package com.todotchi.backend.controller;

import com.todotchi.backend.entity.Shop;
import com.todotchi.backend.service.ShopService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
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
     * Retrieves a list of all items available in the shop.
     *
     * @return a list of Shop objects representing the items in the shop
     */
    @GetMapping("/item")
    public List<Shop> getItems() {
        return service.findAll();
    }
}
