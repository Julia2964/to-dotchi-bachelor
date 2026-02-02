package com.todotchi.backend.dto;

import com.todotchi.backend.entity.Shop;

public class ClosetDto {
    private Shop item;

    public Shop getItem() {
        return item;
    }

    public void setItem(Shop item) {
        this.item = item;
    }
}
