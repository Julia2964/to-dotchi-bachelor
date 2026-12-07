package com.todotchi.backend.exception;

/**
 * Thrown when a user tries to access or modify a resource that does not belong to them.
 * The {@link GlobalExceptionHandler} maps it to HTTP 403 Forbidden.
 */
public class ForbiddenException extends RuntimeException {

    public ForbiddenException(String message) {
        super(message);
    }
}
