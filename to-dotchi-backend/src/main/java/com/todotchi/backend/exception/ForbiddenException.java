package com.todotchi.backend.exception;

/**
 * Thrown when a user tries to access a resource that does not belong to them.
 * Mapped to HTTP 403 Forbidden by the {@link GlobalExceptionHandler}.
 */
public class ForbiddenException extends RuntimeException {

    public ForbiddenException(String message) {
        super(message);
    }
}
