package com.todotchi.backend.exception;

/**
 * Thrown when a requested resource does not exist.
 * Handled centrally by {@link GlobalExceptionHandler} and mapped to HTTP 404.
 */
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }
}
