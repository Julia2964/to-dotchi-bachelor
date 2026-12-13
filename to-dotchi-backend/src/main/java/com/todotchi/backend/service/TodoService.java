package com.todotchi.backend.service;

import com.todotchi.backend.entity.Account;
import com.todotchi.backend.entity.ToDotchi;
import com.todotchi.backend.entity.Todo;
import com.todotchi.backend.repository.AccountRepository;
import com.todotchi.backend.repository.ToDotchiRepository;
import com.todotchi.backend.repository.TodoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;


@Service
public class TodoService {
    private final TodoRepository repo;

    @Autowired
    private ToDotchiRepository toDotchiRepository;

    @Autowired
    private AccountRepository accountRepository;

    public TodoService(TodoRepository repo) {
        this.repo = repo;
    }

    /**
     * Adds a new To-do item to the database.
     *
     * @param title    the title of the to-do item
     * @param isDone   the completion status of the to-do item
     * @param dueDate  the due date of the to-do item, represented as a string
     * @param category the category associated with the to-do item
     * @param workload the workload associated with the to-do item, represented as an integer
     * @return the saved To-do object
     */
    public Todo addTodo(String title, LocalDateTime dueDate, Todo.Category category, Integer workload, boolean isDone, String mail) {
        return repo.save(new Todo(title, dueDate, category, workload, isDone, mail));
    }

    /**
     * Retrieves all To-do items from the database.
     *
     * @return a list of all To-do objects
     */
    public List<Todo> findByIsDoneFalse(String mail) {
        return repo.findByIsDoneFalseAndMail(mail);
    }

    /**
     * Marks a To-do item as done based on its ID.
     *
     * @param id the unique identifier of the To-do item to be marked as done
     * @return the updated To-do object with its completion status set to true
     */
    public Todo markAsDone(int id, String mail) {
        Todo todo = repo.findById(id)
                .filter(t -> t.getMail().equals(mail))
                .orElseThrow(() -> new RuntimeException("Todo not found"));

        if (!todo.isDone()) {
            todo.setDone(true);

            // Hole ToDotchi des Nutzers
            Account account = accountRepository.findByMail(mail)
                    .orElseThrow(() -> new RuntimeException("Account not found"));
            ToDotchi toDotchi = toDotchiRepository.findByOwner(account)
                    .orElseThrow(() -> new RuntimeException("ToDotchi not found"));

            // Workload als Belohnung
            int reward = todo.getWorkload();
            toDotchi.setCoins(toDotchi.getCoins() + reward);
            toDotchiRepository.save(toDotchi); // Coins speichern

            return repo.save(todo);
        }

        return repo.save(todo);
    }

    /**
     * Updates an existing To-do item with the provided values.
     *
     * @param id       the unique identifier of the To-do item to be updated
     * @param mail     the mail of the current user
     * @param title    the new title of the to-do item
     * @param dueDate  the new due date of the to-do item
     * @param category the new category associated with the to-do item
     * @param workload the new workload associated with the to-do item
     * @return the updated To-do object
     * @throws NoSuchElementException if no To-do with the given ID exists
     * @throws SecurityException      if the To-do belongs to another user
     */
    public Todo updateTodo(int id, String mail, String title, LocalDateTime dueDate, Todo.Category category, Integer workload) {
        Todo todo = getOwnedTodo(id, mail);

        todo.setTitle(title);
        todo.setDueDateTime(dueDate);
        todo.setCategory(category);
        todo.setWorkload(workload);

        return repo.save(todo);
    }

    /**
     * Deletes a To-do item based on its ID.
     *
     * @param id   the unique identifier of the To-do item to be deleted
     * @param mail the mail of the current user
     * @throws NoSuchElementException if no To-do with the given ID exists
     * @throws SecurityException      if the To-do belongs to another user
     */
    public void deleteTodo(int id, String mail) {
        Todo todo = getOwnedTodo(id, mail);
        repo.delete(todo);
    }

    /**
     * Finds a To-do by its ID and checks that it belongs to the given user.
     *
     * @param id   the unique identifier of the To-do item
     * @param mail the mail of the current user
     * @return the found To-do object
     * @throws NoSuchElementException if no To-do with the given ID exists
     * @throws SecurityException      if the To-do belongs to another user
     */
    private Todo getOwnedTodo(int id, String mail) {
        Optional<Todo> maybeTodo = repo.findById(id);
        if (maybeTodo.isEmpty()) {
            throw new NoSuchElementException("Todo not found");
        }
        Todo todo = maybeTodo.get();
        if (!mail.equals(todo.getMail())) {
            throw new SecurityException("Todo belongs to another user");
        }
        return todo;
    }

    /**
     * Retrieves all to-do items that have been marked as completed (isDone = true).
     *
     * @return a list of {@link Todo} objects that are completed
     */
    public List<Todo> findByIsDoneTrueOrderByDueDateDesc() {
        return repo.findByIsDoneTrueOrderByDueDateDesc();
    }

}
