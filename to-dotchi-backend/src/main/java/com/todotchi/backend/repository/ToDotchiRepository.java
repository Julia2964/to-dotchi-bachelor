package com.todotchi.backend.repository;

import com.todotchi.backend.entity.Account;
import com.todotchi.backend.entity.ToDotchi;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository interface for managing {@link ToDotchi} entities.
 * Extends {@link JpaRepository} to provide basic CRUD operations and adds
 * a custom method to find ToDotchi by its owning account.
 */
@Repository
public interface ToDotchiRepository extends JpaRepository<ToDotchi, Integer> {
    Optional<ToDotchi> findByOwner(Account owner);
    void deleteByOwner(Account owner);

}