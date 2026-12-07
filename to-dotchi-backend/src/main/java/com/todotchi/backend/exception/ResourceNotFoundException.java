package com.todotchi.backend.exception;

/**
 * Thrown if a requested resource does not exist.
 * Returned as HTTP 404 by {@link GlobalExceptionHandler}.
 */
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }
}
