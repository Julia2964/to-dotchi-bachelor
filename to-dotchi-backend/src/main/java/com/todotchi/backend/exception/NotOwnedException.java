package com.todotchi.backend.exception;

/**
 * Thrown when a user tries to access a resource that belongs to another user.
 * Handled centrally by the {@link GlobalExceptionHandler} and mapped to HTTP 403.
 */
public class NotOwnedException extends RuntimeException {

    public NotOwnedException(String message) {
        super(message);
    }
}
