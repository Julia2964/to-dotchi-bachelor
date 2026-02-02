package com.todotchi.backend.dto;

import com.todotchi.backend.entity.Todo;

import java.time.LocalDateTime;

public class ToDoDto {
    private String title;
    private LocalDateTime dueDate;
    private Todo.Category category;
    private String description;
    private int workload;
    private boolean isDone;
    private int rewardCoins;
    private int toDotchiId;

    public ToDoDto() {
    }

    public ToDoDto(String title, String description, int rewardCoins, int toDotchiId) {
        this.title = title;
        this.description = description;
        this.rewardCoins = rewardCoins;
        this.toDotchiId = toDotchiId;
    }

    // Getter/Setter
    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public int getRewardCoins() {
        return rewardCoins;
    }

    public void setRewardCoins(int rewardCoins) {
        this.rewardCoins = rewardCoins;
    }

    public int getToDotchiId() {
        return toDotchiId;
    }

    public void setToDotchiId(int toDotchiId) {
        this.toDotchiId = toDotchiId;
    }

    public LocalDateTime getDueDate() {return dueDate;}

    public void setDueDate(LocalDateTime dueDate) {this.dueDate = dueDate;}

    public Todo.Category getCategory() {return category;}

    public void setCategory(Todo.Category category) {this.category = category;}

    public int getWorkload() {return workload;}

    public void setWorkload(int workload) {this.workload = workload;}

    public boolean isDone() {return isDone;}

    public void setDone(boolean done) {isDone = done;}
}
