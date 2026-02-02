package com.todotchi.backend.service;

import com.todotchi.backend.entity.Account;
import com.todotchi.backend.entity.Closet;
import com.todotchi.backend.entity.Shop;
import com.todotchi.backend.entity.ToDotchi;
import com.todotchi.backend.repository.ClosetRepository;
import com.todotchi.backend.repository.ToDotchiRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ClosetService {
    private final ClosetRepository repo;
    private final ToDotchiRepository toDotchiRepository;

    public ClosetService(ClosetRepository repo, ToDotchiRepository toDotchiRepository) {
        this.repo = repo;
        this.toDotchiRepository = toDotchiRepository;
    }

    /**
     * Adds an item to the user's closet after checking if they have enough coins.
     * Deducts the item's price from the user's ToDotchi coins.
     *
     * @param item The shop item to be added.
     * @param user The user who is purchasing the item.
     * @return The saved Closet entity.
     * @throws IllegalArgumentException If the user does not have enough coins.
     * @throws RuntimeException If the user's ToDotchi is not found.
     */
    public Closet addItemToCloset(Shop item, Account user) {

        ToDotchi toDochi = toDotchiRepository.findByOwner(user)
                .orElseThrow(() -> new RuntimeException("ToDotchi not found"));

        if (toDochi.getCoins() < item.getPrice()) {
            throw new IllegalArgumentException("Not enough coins to buy");
        }

        // Münzen abziehen
        toDochi.setCoins(toDochi.getCoins() - item.getPrice());


        Closet closet = new Closet();
        closet.setItem(item);
        closet.setUser(user);
        return repo.save(closet);
    }

    /**
     * Retrieves all items currently in the user's closet.
     *
     * @param currentUser The user whose closet is being queried.
     * @return A list of Closet items.
     */
    public List<Closet> getClosetItemsForUser(Account currentUser) {
        return repo.findAllByUser(currentUser);
    }
}
