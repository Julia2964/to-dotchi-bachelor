package com.todotchi.backend.controller;

import com.todotchi.backend.dto.ToDoDto;
import com.todotchi.backend.entity.Todo;
import com.todotchi.backend.service.TodoService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import javax.persistence.EntityNotFoundException;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;


@RestController
@RequestMapping("/api")
public class TodoController {
    private final TodoService service;

    public TodoController(TodoService service) {this.service = service;}

    /**
     * Creates a new To-do item based on the provided request body and adds it to the database.
     *
     * @param body a map containing the to-do details. The expected keys are:
     *             - "title": the title of the to-do item
     *             - "isDone": the completion status of the to-do, represented as a boolean ("true"/"false")
     *             - "dueDate": the due date of the to-do item, represented as a string
     *             - "category": the category associated with the to-do item
     *             - "workload": the workload associated with the to-do, represented as an integer
     * @return a ResponseEntity containing the newly created To-do object
     */
    @PostMapping("/todos")
    public ResponseEntity<Todo> addTodo(@RequestBody ToDoDto body) {
        String mail = SecurityContextHolder.getContext().getAuthentication().getName();
        LocalDateTime dueDate = body.getDueDate();
        Todo.Category category = body.getCategory();

        Todo todo = service.addTodo(
                body.getTitle(),
                dueDate,
                category,
                body.getWorkload(),
                body.isDone(),
                mail
        );

        return ResponseEntity.ok(todo);
    }


    /**
     * Retrieves a list of all To-do items.
     *
     * @return a ResponseEntity containing a list of all To-do objects
     */
    @GetMapping("/todos")
    public List<Todo> getOpenTodos() {
        String mail = SecurityContextHolder.getContext().getAuthentication().getName();
        return service.findByIsDoneFalse(mail);
    }

    /**
     * Marks a To-do item as done based on its ID and updates its status in the database.
     *
     * @param id the unique identifier of the To-do item to be marked as done
     * @return a ResponseEntity containing the updated To-do object with its completion status set to true
     */
    @PutMapping("/todos/{id}/done")
    public ResponseEntity<Todo> markAsDone(@PathVariable int id) {
        String mail = SecurityContextHolder.getContext().getAuthentication().getName();
        Todo todo = service.markAsDone(id, mail);
        return ResponseEntity.ok(todo);
    }

    /**
     * Updates an existing To-do item based on its ID.
     * Accepts the same fields as creating a to-do (title, dueDate, category, workload).
     *
     * @param id   the unique identifier of the To-do item to be updated
     * @param body the updated to-do details (same keys as creating a to-do)
     * @return a ResponseEntity containing the updated To-do object,
     *         HTTP 403 if the to-do belongs to another user
     *         or HTTP 404 if it does not exist
     */
    @PutMapping("/todos/{id}")
    public ResponseEntity<Todo> updateTodo(@PathVariable int id, @RequestBody ToDoDto body) {
        String mail = SecurityContextHolder.getContext().getAuthentication().getName();
        try {
            Todo todo = service.updateTodo(
                    id,
                    body.getTitle(),
                    body.getDueDate(),
                    body.getCategory(),
                    body.getWorkload(),
                    mail
            );
            return ResponseEntity.ok(todo);
        } catch (EntityNotFoundException e) {
            return ResponseEntity.notFound().build();
        } catch (AccessDeniedException e) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
    }

    /**
     * Deletes a To-do item based on its ID.
     *
     * @param id the unique identifier of the To-do item to be deleted
     * @return HTTP 204 No Content if deleted,
     *         HTTP 403 if the to-do belongs to another user
     *         or HTTP 404 if it does not exist
     */
    @DeleteMapping("/todos/{id}")
    public ResponseEntity<Void> deleteTodo(@PathVariable int id) {
        String mail = SecurityContextHolder.getContext().getAuthentication().getName();
        try {
            service.deleteTodo(id, mail);
            return ResponseEntity.noContent().build();
        } catch (EntityNotFoundException e) {
            return ResponseEntity.notFound().build();
        } catch (AccessDeniedException e) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
    }

    /**
     * Retrieves a list of all completed To-do items (isDone = true).
     *
     * @return a ResponseEntity containing a list of completed To-do objects
     */
    @GetMapping("/todos/done")
    public List<Todo> getDoneTodos() {
        return service.findByIsDoneTrueOrderByDueDateDesc();
    }
}

