package com.todotchi.backend.initializer;

import com.todotchi.backend.entity.Account;
import com.todotchi.backend.entity.Shop;
import com.todotchi.backend.entity.ToDotchi;
import com.todotchi.backend.entity.Todo;
import com.todotchi.backend.repository.AccountRepository;
import com.todotchi.backend.repository.ShopRepository;
import com.todotchi.backend.repository.ToDotchiRepository;
import com.todotchi.backend.repository.TodoRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.logging.Logger;

@Component
public class DataInitializer implements CommandLineRunner {
    private final ShopRepository repo;
    private final TodoRepository todoRepo;
    private final AccountRepository accountRepo;
    private final ToDotchiRepository toDotchiRepo;

    public DataInitializer(ShopRepository repo, TodoRepository todoRepo, AccountRepository accountRepo, ToDotchiRepository toDotchiRepo) {
        this.repo = repo;
        this.todoRepo = todoRepo;
        this.accountRepo = accountRepo;
        this.toDotchiRepo = toDotchiRepo;
    }
    private static final Logger logger = Logger.getLogger(DataInitializer.class.getName());

    @Override
    public void run(String... args) {
        /**
         * creates shop items
         */
        if (repo.count() == 0) {
            repo.saveAll(List.of(
                    new Shop(Shop.Category.hat, "cap", "sprites/clothes/hat_cap.png", 10),
                    new Shop(Shop.Category.hat, "crown", "sprites/clothes/hat_crown.png", 50),
                    new Shop(Shop.Category.shirt, "heart print", "sprites/clothes/shirt_heart.png", 12),
                    new Shop(Shop.Category.shirt, "top", "sprites/clothes/shirt_top.png", 15),
                    new Shop(Shop.Category.food, "carrot", "sprites/food/carrot.png", 2),
                    new Shop(Shop.Category.food, "mushroom", "sprites/food/mushroom.png", 2),
                    new Shop(Shop.Category.food, "burger", "sprites/food/burger.png", 2),
                    new Shop(Shop.Category.drinks, "water", "sprites/drinks/water.png", 2),
                    new Shop(Shop.Category.drinks, "coffee", "sprites/drinks/coffee.png", 2),
                    new Shop(Shop.Category.toys, "ball", "sprites/fun/ball.png", 2),
                    new Shop(Shop.Category.toys, "cards", "sprites/fun/cards.png", 2),
                    new Shop(Shop.Category.toys, "balloon", "sprites/fun/balloon.png", 2),
                    new Shop(Shop.Category.toys, "guitar", "sprites/fun/guitar.png", 2),
                    new Shop(Shop.Category.sport, "basketball", "sprites/sport/basketball.png", 2),
                    new Shop(Shop.Category.sport, "football", "sprites/sport/football.png", 2),
                    new Shop(Shop.Category.study, "math", "sprites/study/math.png", 2),
                    new Shop(Shop.Category.trousers, "cargo shorts", "sprites/clothes/trouser_cargo.png",13)
            ));
            logger.info("shop data initialized.");
        } else {
            logger.info("shop data was already initialized, move on without initialization.");
        }
    }
}
