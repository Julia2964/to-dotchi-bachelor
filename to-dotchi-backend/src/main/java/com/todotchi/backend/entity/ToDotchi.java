package com.todotchi.backend.entity;

import javax.persistence.*;
import java.time.LocalDateTime;

/**
 * Represents a ToDotchi, the character owned by a user.
 * Tracks its stats (hunger, thirst,...), clothing and timestamps for activities
 */
@Entity
@Table(name = "to_dotchi")
public class ToDotchi {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(nullable = false)
    private Account owner;

    @Column(nullable = false, length = 25)
    private String name;

    @Column(nullable = false)
    private int hunger = 3;

    @Column(nullable = false)
    private int thirst = 3;

    @Column(nullable = false)
    private int happiness = 2;

    @Column(nullable = false)
    private int smartness = 1;

    @Column(nullable = false)
    private int sport = 1;

    @Column(name = "last_meal", nullable = false)
    private LocalDateTime lastMeal;

    @Column(name = "last_drink", nullable = false)
    private LocalDateTime lastDrink;

    @Column(name = "last_fun", nullable = false)
    private LocalDateTime lastFun;

    @Column(name = "last_learn", nullable = false)
    private LocalDateTime lastLearn;

    @Column(name = "last_sport", nullable = false)
    private LocalDateTime lastSport;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "shirt")
    private Closet shirt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "trousers")
    private Closet trousers;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "hat")
    private Closet hat;

    @Column(nullable = false)
    private int coins = 10;

    /**
     * Default constructor for JPA.
     */
    public ToDotchi() {
    }

    /**
     * constructor used for test user initialization
     */
    public ToDotchi(int id, Account owner, String name, int hunger, int thirst,
                    int happiness, int smartness, int sport, LocalDateTime lastMeal,
                    LocalDateTime lastDrink, LocalDateTime lastFun, LocalDateTime lastLearn,
                    LocalDateTime lastSport, Closet shirt, Closet trousers, Closet hat, int coins) {
        this.id = id;
        this.owner = owner;
        this.name = name;
        this.hunger = hunger;
        this.thirst = thirst;
        this.happiness = happiness;
        this.smartness = smartness;
        this.sport = sport;
        this.lastMeal = lastMeal;
        this.lastDrink = lastDrink;
        this.lastFun = lastFun;
        this.lastLearn = lastLearn;
        this.lastSport = lastSport;
        this.shirt = shirt;
        this.trousers = trousers;
        this.hat = hat;
        this.coins = coins;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public Account getOwner() {
        return owner;
    }

    public void setOwner(Account owner) {
        this.owner = owner;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getHunger() {
        return hunger;
    }

    public void setHunger(int hunger) {
        this.hunger = hunger;
    }

    public int getThirst() {
        return thirst;
    }

    public void setThirst(int thirst) {
        this.thirst = thirst;
    }

    public int getHappiness() {
        return happiness;
    }

    public void setHappiness(int happiness) {
        this.happiness = happiness;
    }

    public int getSmartness() {
        return smartness;
    }

    public void setSmartness(int smartness) {
        this.smartness = smartness;
    }

    public int getSport() {
        return sport;
    }

    public void setSport(int sport) {
        this.sport = sport;
    }

    public LocalDateTime getLastMeal() {
        return lastMeal;
    }

    public void setLastMeal(LocalDateTime lastMeal) {
        this.lastMeal = lastMeal;
    }

    public LocalDateTime getLastDrink() {
        return lastDrink;
    }

    public void setLastDrink(LocalDateTime lastDrink) {
        this.lastDrink = lastDrink;
    }

    public LocalDateTime getLastFun() {
        return lastFun;
    }

    public void setLastFun(LocalDateTime lastFun) {
        this.lastFun = lastFun;
    }

    public LocalDateTime getLastLearn() {
        return lastLearn;
    }

    public void setLastLearn(LocalDateTime lastLearn) {
        this.lastLearn = lastLearn;
    }

    public LocalDateTime getLastSport() {
        return lastSport;
    }

    public void setLastSport(LocalDateTime lastSport) {
        this.lastSport = lastSport;
    }

    public Closet getShirt() {
        return shirt;
    }

    public void setShirt(Closet shirt) {
        this.shirt = shirt;
    }

    public Closet getTrousers() {
        return trousers;
    }

    public void setTrousers(Closet trousers) {
        this.trousers = trousers;
    }

    public Closet getHat() {
        return hat;
    }

    public void setHat(Closet hat) {
        this.hat = hat;
    }

    public int getCoins() {
        return coins;
    }

    public void setCoins(int coins) {
        this.coins = coins;
    }
}



