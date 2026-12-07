package com.todotchi.backend.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import javax.persistence.EntityNotFoundException;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.logging.Logger;

/**
 * Central error handling for the REST API.
 * Maps exceptions to HTTP status codes and returns a consistent JSON body
 * containing the HTTP status and an error message.
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger logger = Logger.getLogger(GlobalExceptionHandler.class.getName());

    /**
     * A requested ToDotchi (or its owning account) does not exist -> HTTP 404.
     */
    @ExceptionHandler(ToDotchiNotFoundException.class)
    public ResponseEntity<Map<String, Object>> handleToDotchiNotFound(ToDotchiNotFoundException e) {
        return buildResponse(HttpStatus.NOT_FOUND, e.getMessage());
    }

    /**
     * A referenced entity (e.g. a clothing item) does not exist -> HTTP 404.
     */
    @ExceptionHandler(EntityNotFoundException.class)
    public ResponseEntity<Map<String, Object>> handleEntityNotFound(EntityNotFoundException e) {
        return buildResponse(HttpStatus.NOT_FOUND, e.getMessage());
    }

    /**
     * The requested ToDotchi belongs to another user -> HTTP 403.
     */
    @ExceptionHandler(ToDotchiAccessDeniedException.class)
    public ResponseEntity<Map<String, Object>> handleAccessDenied(ToDotchiAccessDeniedException e) {
        return buildResponse(HttpStatus.FORBIDDEN, e.getMessage());
    }

    /**
     * Business rule violations (e.g. not hungry, not enough coins) -> HTTP 400.
     */
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Map<String, Object>> handleIllegalArgument(IllegalArgumentException e) {
        return buildResponse(HttpStatus.BAD_REQUEST, e.getMessage());
    }

    private ResponseEntity<Map<String, Object>> buildResponse(HttpStatus status, String message) {
        logger.warning("Request failed: status=" + status.value() + ", message=" + message);
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("status", status.value());
        body.put("message", message);
        return ResponseEntity.status(status).body(body);
    }
}
