package com.todotchi.backend.dto;

/**
 * Data Transfer Object representing a simplified view of ToDotchi.
 * Contains only selected fields for data transfer between layers.
 */
public class ToDotchiDto {

    private String name;
    private int hunger;
    private int thirst;
    private int accountId;
    private int happiness;
    private int smartness;
    private int sport;
    private int coins;
    private int hatId;
    private int shirtId;
    private int trousersId;

    /**
     * Constructs a new ToDotchiDto with the specified name, hunger and thirst level
     * @param name
     * @param hunger
     * @param thirst
     * @param happiness
     * @param smartness
     * @param sport
     *
     */
    public ToDotchiDto(String name, int hunger, int thirst, int happiness, int smartness, int sport, int accountId, int coins){
        this.name = name;
        this.hunger = hunger;
        this.thirst = thirst;
        this.happiness =happiness;
        this.smartness = smartness;
        this.sport = sport;
        this.accountId = accountId;
        this.coins = coins;
    }

    // Getter and Setter
    public int getHappiness(){ return happiness; }
    public void setHappiness(int happiness) { this.happiness = happiness; }

    public int getSmartness(){ return smartness; }
    public void setSmartness(int smartness) { this.smartness = smartness; }

    public int getSport(){ return sport; }
    public void setSport(int sport) { this.sport = sport; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public int getHunger() { return hunger; }
    public void setHunger(int hunger) { this.hunger = hunger; }

    public int getThirst() { return thirst; }
    public void setThirst(int thirst) { this.thirst = thirst; }

    public int getAccountId() { return accountId; }
    public void setAccountId(int accountId) { this.accountId = accountId; }

    public int getCoins() {
        return coins;
    }
    public void setCoins(int coins) {
        this.coins = coins;
    }

    public Integer getHatId() { return hatId; }
    public void setHatId(Integer hatId) { this.hatId = hatId; }

    public Integer getShirtId() { return shirtId; }
    public void setShirtId(Integer shirtId) { this.shirtId = shirtId; }

    public Integer getTrousersId() { return trousersId; }
    public void setTrousersId(Integer trousersId) { this.trousersId = trousersId; }


}
