package com.todotchi.backend.entity;
import javax.persistence.*;

/**
 * Represents an item stored in a user's closet.
 * Each closet entry links to an item from the shop that the user owns.
 */
@Entity
@Table(name = "closet")
public class Closet {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "item", nullable = false)
    private Shop item;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", nullable = false)
    private Account user;

    /**
     * Default constructor required by JPA
     */
    public Closet() {
    }

    /**
     * Constructs a closet entry with the given shop item
     * @param item Shop item
     */
    public Closet(Shop item) {
        this.item = item;
    }

    /**
     * Gets the unique ID of the closet item
     * @return ID
     */
    public int getId() {
        return id;
    }

    /**
     * Sets the unique ID of the closet item
     * @return ID
     */
    public void setId(int id) {
        this.id = id;
    }

    /**
     * Gets the associated shop item
     * @return item
     */
    public Shop getItem() {
        return item;
    }

    /**
     * Sets the associated shop item
     * @return item
     */
    public void setItem(Shop item) {
        this.item = item;
    }

    /**
     *  Gets associated user
     * @return user
     */
    public Account getUser() {
        return user;
    }

    /**
     * sets associated user
     * @param user
     */
    public void setUser(Account user) {
        this.user = user;
    }
}
