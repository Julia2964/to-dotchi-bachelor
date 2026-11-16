package com.todotchi.backend.service;

import com.todotchi.backend.entity.Shop;
import com.todotchi.backend.repository.ShopRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ShopService {
    private final ShopRepository repo;

    public ShopService(ShopRepository repo) {this.repo = repo;}

    /**
     * Retrieves all shop items from the repository.
     *
     * @return a list of all shop items
     */
    public List<Shop> findAll() {
        return repo.findAll();
    }

    /**
     * Retrieves all shop items of the given category from the repository.
     *
     * @param category the category to filter by
     * @return a list of shop items belonging to the given category
     */
    public List<Shop> findByCategory(Shop.Category category) {
        return repo.findByCategory(category);
    }
}
