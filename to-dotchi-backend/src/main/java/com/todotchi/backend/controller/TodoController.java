package com.todotchi.backend.controller;

import com.todotchi.backend.dto.ToDoDto;
import com.todotchi.backend.entity.Todo;
import com.todotchi.backend.service.TodoService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;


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
     * @return a ResponseEntity containing the newly created To-do object, or a bad request
     *         with a JSON body naming the invalid fields if the input is invalid
     */
    @PostMapping("/todos")
    public ResponseEntity<?> addTodo(@RequestBody ToDoDto body) {
        Map<String, String> errors = validateTodo(body);
        if (!errors.isEmpty()) {
            return ResponseEntity.badRequest().body(errors);
        }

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
     * Validates the to-do data sent by the client.
     *
     * @return a map with the field name and error message of every invalid field,
     *         empty if the to-do is valid
     */
    private Map<String, String> validateTodo(ToDoDto body) {
        Map<String, String> errors = new LinkedHashMap<>();

        if (body.getTitle() == null || body.getTitle().isBlank()) {
            errors.put("title", "must not be empty");
        } else if (body.getTitle().length() > 250) {
            errors.put("title", "must not exceed 250 characters");
        }
        if (body.getDueDate() == null) {
            errors.put("dueDate", "is required");
        }
        if (body.getCategory() == null) {
            errors.put("category", "is required");
        }
        if (body.getWorkload() < 1 || body.getWorkload() > 3) {
            errors.put("workload", "must be an integer between 1 and 3");
        }

        return errors;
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
     * Retrieves a list of all completed To-do items (isDone = true).
     *
     * @return a ResponseEntity containing a list of completed To-do objects
     */
    @GetMapping("/todos/done")
    public List<Todo> getDoneTodos() {
        return service.findByIsDoneTrueOrderByDueDateDesc();
    }
}

