package com.todotchi.backend.controller;

import com.todotchi.backend.dto.ToDoDto;
import com.todotchi.backend.entity.Todo;
import com.todotchi.backend.service.TodoService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import javax.validation.Valid;
import java.util.LinkedHashMap;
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
     * @return a ResponseEntity containing the newly created To-do object
     */
    @PostMapping("/todos")
    public ResponseEntity<Todo> addTodo(@Valid @RequestBody ToDoDto body) {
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
     * Retrieves a list of all completed To-do items (isDone = true).
     *
     * @return a ResponseEntity containing a list of completed To-do objects
     */
    @GetMapping("/todos/done")
    public List<Todo> getDoneTodos() {
        return service.findByIsDoneTrueOrderByDueDateDesc();
    }

    /**
     * Returns HTTP 400 with a JSON body that names the invalid fields,
     * if the request body of a to-do fails validation.
     *
     * @param ex the validation exception thrown for a request body annotated with @Valid
     * @return a ResponseEntity with status 400 and the invalid fields with their error messages
     */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> handleValidationErrors(MethodArgumentNotValidException ex) {
        Map<String, String> fields = new LinkedHashMap<>();
        ex.getBindingResult().getFieldErrors()
                .forEach(error -> fields.putIfAbsent(error.getField(), error.getDefaultMessage()));

        Map<String, Object> body = new LinkedHashMap<>();
        body.put("status", 400);
        body.put("error", "Bad Request");
        body.put("fields", fields);
        return ResponseEntity.badRequest().body(body);
    }
}

