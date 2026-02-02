package com.todotchi.backend.repository;

import com.todotchi.backend.entity.Account;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;


/**
 * Repository interface for accessing {@link Account} entities from the database.
 * Extends {@link JpaRepository} to provide basic CRUD operations.
 */
@Repository
public interface AccountRepository extends JpaRepository<Account, Integer> {
    Optional<Account> findByMail(String mail);
}

