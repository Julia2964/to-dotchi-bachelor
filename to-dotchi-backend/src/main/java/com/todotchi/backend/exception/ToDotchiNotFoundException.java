package com.todotchi.backend.exception;

/**
 * Thrown when a requested ToDotchi (or the account it belongs to) does not exist.
 * Mapped to HTTP 404 by the {@link GlobalExceptionHandler}.
 */
public class ToDotchiNotFoundException extends RuntimeException {

    public ToDotchiNotFoundException(String message) {
        super(message);
    }
}
