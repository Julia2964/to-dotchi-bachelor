package com.todotchi.backend.entity;
import com.fasterxml.jackson.annotation.JsonIgnore;
import javax.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "todo")
public class Todo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public int id;

    @Column(nullable = false, length = 250)
    public String title;

    @Column(nullable = false)
    public LocalDateTime dueDate;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    public Category category;

    @ManyToOne
    @JoinColumn(name = "toDotchi")
    public ToDotchi toDotchi;

    @Column(nullable = false)
    public Integer workload = 1;

    @Column(nullable = false)
    public boolean isDone = false;

    public enum Category {
        studying, sport, household, other_stuff
    }

    /**
     * Account this to-do belongs to (foreign key account_id)
     */
    @ManyToOne(optional = false)
    @JoinColumn(name = "account_id", nullable = false)
    @JsonIgnore
    private Account account;

    // JPA needs empty constructor
    public Todo() {}

    public Todo(String title, LocalDateTime dueDate, Category category, Integer workload, boolean isDone, Account account) {
        this.title = title;
        this.dueDate = dueDate;
        this.category = category;
        this.toDotchi = toDotchi;
        this.workload = workload;
        this.isDone = isDone;
        this.account = account;
    }

    // Getter and Setter
    public int getId() {return id;}

    public void setId(int id) {this.id = id;}

    public String getTitle() {return title;}

    public void setTitle(String title) {this.title = title;}

    public boolean isDone() {return isDone;}

    public void setDone(boolean done) {isDone = done;}

    public LocalDateTime getDueDate() {return dueDate;}

    public void setDueDateTime(LocalDateTime dueDate) {this.dueDate = dueDate;}

    public Category getCategory() {return category;}

    public void setCategory(Category category) {this.category = category;}

    public int getWorkload() {return workload;}

    public void setWorkload(int workload) {this.workload = workload;}

    public Account getAccount() {return account;}

    public void setAccount(Account account) {this.account = account;}

    public ToDotchi getToDotchi() {
        return toDotchi;
    }

    public void setToDotchi(ToDotchi toDotchi) {
        this.toDotchi = toDotchi;
    }

    @Override
    public String toString() {
        return "Todo{" +
                "id=" + id +
                ", title='" + title + '\'' +
                ", isDone=" + isDone +
                ", dueDate='" + dueDate + '\'' +
                ", category='" + category + '\'' +
                ", workload=" + workload +
                '}';
    }
}

