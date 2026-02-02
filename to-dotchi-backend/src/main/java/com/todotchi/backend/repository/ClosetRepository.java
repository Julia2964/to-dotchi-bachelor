package com.todotchi.backend.repository;

import com.todotchi.backend.entity.Account;
import com.todotchi.backend.entity.Closet;
import com.todotchi.backend.entity.Shop;
import com.todotchi.backend.entity.ToDotchi;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

/**
 * Repository interface for accessing and managing {@link Closet} entities.
 */
public interface ClosetRepository extends JpaRepository<Closet, Integer> {
    List<Closet> findAllByUser(Account currentUser);
    void deleteByUser(Account user);
    //save method is inherited automatically
}
