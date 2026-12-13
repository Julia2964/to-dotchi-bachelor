package com.todotchi.backend.repository;

import com.todotchi.backend.entity.Account;
import com.todotchi.backend.entity.Todo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

/**
 * Repository interface for accessing and managing {@link Todo} entities.
 *
 * This interface extends the {@link JpaRepository}, providing basic CRUD
 * operations and additional query methods for the {@link Todo} entity.
 */
public interface TodoRepository extends JpaRepository<Todo, Integer> {
    Optional<Todo> findById(int id);
    List<Todo> findByIsDoneFalse();
    List<Todo> findByIsDoneFalseAndMail(String mail);
    List<Todo> findByIsDoneTrueOrderByDueDateDesc();
    List<Todo> findByIsDoneTrueAndMailOrderByDueDateDesc(String mail);
    void deleteByMail(String mail);
    boolean existsByMail(String mail);
}

