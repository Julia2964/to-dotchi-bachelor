package com.todotchi.backend.exception;

/**
 * Thrown when a user tries to access a ToDotchi that does not belong to them.
 * Mapped to HTTP 403 by the {@link GlobalExceptionHandler}.
 */
public class ToDotchiAccessDeniedException extends RuntimeException {

    public ToDotchiAccessDeniedException(String message) {
        super(message);
    }
}
