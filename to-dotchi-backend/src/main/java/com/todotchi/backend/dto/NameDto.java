package com.todotchi.backend.dto;

/**
 * Data Transfer Object for renaming a ToDotchi.
 * Contains only the new name for data transfer between layers.
 */
public class NameDto {

    private String name;

    /**
     * Default constructor for JSON deserialization.
     */
    public NameDto() {
    }

    /**
     * Constructs a new NameDto with the specified name.
     * @param name the new name for the ToDotchi
     */
    public NameDto(String name) {
        this.name = name;
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
}
