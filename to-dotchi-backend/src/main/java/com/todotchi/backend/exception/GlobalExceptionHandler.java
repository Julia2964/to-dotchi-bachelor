package com.todotchi.backend.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Central exception handling for the REST API.
 * Maps exceptions to the correct HTTP status code and returns them as a
 * consistent JSON response containing the status and an error message,
 * instead of ending in an HTTP 500 Internal Server Error.
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    /**
     * Handles requests for resources that do not exist.
     *
     * @param ex the thrown exception
     * @return HTTP 404 with a JSON error body
     */
    @ExceptionHandler(NotFoundException.class)
    public ResponseEntity<Map<String, Object>> handleNotFound(NotFoundException ex) {
        return buildResponse(HttpStatus.NOT_FOUND, ex.getMessage());
    }

    /**
     * Handles requests for resources that belong to another user.
     *
     * @param ex the thrown exception
     * @return HTTP 403 with a JSON error body
     */
    @ExceptionHandler(NotOwnedException.class)
    public ResponseEntity<Map<String, Object>> handleNotOwned(NotOwnedException ex) {
        return buildResponse(HttpStatus.FORBIDDEN, ex.getMessage());
    }

    /**
     * Builds the consistent JSON error body used for all handled errors.
     *
     * @param status  HTTP status to return
     * @param message error message describing the problem
     * @return JSON body with status, error and message
     */
    private ResponseEntity<Map<String, Object>> buildResponse(HttpStatus status, String message) {
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("status", status.value());
        body.put("error", status.getReasonPhrase());
        body.put("message", message);
        return ResponseEntity.status(status).body(body);
    }
}
