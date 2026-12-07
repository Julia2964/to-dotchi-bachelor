package com.todotchi.backend.exception;

/**
 * Thrown when a requested resource does not exist.
 * The {@link GlobalExceptionHandler} maps it to HTTP 404 Not Found.
 */
public class NotFoundException extends RuntimeException {

    public NotFoundException(String message) {
        super(message);
    }
}
