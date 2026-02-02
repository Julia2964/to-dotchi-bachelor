package com.todotchi.backend.entity;
import javax.persistence.*;

/**
 * Represents an item in the shop that can be purchased by a ToDotchi.
 * Each item belongs to a category and includes a description, image and price.
 */
@Entity
@Table(name = "shop")
public class Shop {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private Category category;

    @Column(nullable = false, length = 100)
    private String description;

    @Column(nullable = false)
    private String image;

    @Column(nullable = false)
    private int price;

    public enum Category {
        shirt,
        trousers,
        hat,
        food,
        drinks,
        toys,
        study,
        sport
    }

    /**
     * Default constructor required by JPA
     */
    public Shop() {
    }

    /**
     * Constructor to create a shop item
     * @param category
     * @param description
     * @param image
     * @param price
     */
    public Shop(Category category, String description, String image, int price) {
        this.category = category;
        this.description = description;
        this.image = image;
        this.price = price;
    }

    /**
     * Gets the unique ID of the item
     * @return ID
     */
    public int getId() {
        return id;
    }

    /**
     * Sets the unique ID of the item
     * @return ID
     */
    public void setId(int id) {
        this.id = id;
    }

    /**
     * Gets the category of the item
     * @return category
     */
    public Category getCategory() {
        return category;
    }

    /**
     * Sets the category of the item
     * @return category
     */
    public void setCategory(Category category) {
        this.category = category;
    }

    /**
     * Gets the description of the item
     * @return description
     */
    public String getDescription() {
        return description;
    }

    /**
     * Sets the description of the item
     * @return description
     */
    public void setDescription(String description) {
        this.description = description;
    }

    /**
     * Gets the image path or URL
     * @return image
     */
    public String getImage() {
        return image;
    }

    /**
     * Sets the image path or URL
     * @return image
     */
    public void setImage(String image) {
        this.image = image;
    }

    /**
     * Gets the price of the item in coins
     * @return price
     */
    public int getPrice() {
        return price;
    }

    /**
     * Sets the price of the item in coins
     * @return price
     */
    public void setPrice(int price) {
        this.price = price;
    }


    @Override
    public String toString() {
        return "Shop{" +
                "id=" + id +
                ", category=" + category +
                ", description='" + description + '\'' +
                ", image='" + image + '\'' +
                ", price=" + price +
                '}';
    }

}




