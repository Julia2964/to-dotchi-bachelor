package com.todotchi.backend.exception;

/**
 * Thrown when the logged-in user tries to access a resource that does not belong to them.
 * Handled centrally by {@link GlobalExceptionHandler} and mapped to HTTP 403 Forbidden.
 */
public class ForbiddenException extends RuntimeException {

    public ForbiddenException(String message) {
        super(message);
    }
}
