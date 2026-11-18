package com.todotchi.backend.repository;

import com.todotchi.backend.entity.Shop;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/**
 * Repository interface for accessing and managing {@link Shop} entities.
 */
public interface ShopRepository extends JpaRepository<Shop, Integer> {
    List<Shop> findAll();
    
    List<Shop> findByCategory(Shop.Category category);
}
