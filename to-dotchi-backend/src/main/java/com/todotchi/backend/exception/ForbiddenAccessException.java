package com.todotchi.backend.exception;

/**
 * Thrown when a user tries to access a resource that does not belong to them.
 * Handled centrally by {@link GlobalExceptionHandler} and mapped to HTTP 403.
 */
public class ForbiddenAccessException extends RuntimeException {

    public ForbiddenAccessException(String message) {
        super(message);
    }
}
