package com.todotchi.backend.exception;

/**
 * Thrown when a requested resource (e.g. a ToDotchi or Account) does not exist.
 * Handled centrally by the {@link GlobalExceptionHandler} and mapped to HTTP 404.
 */
public class NotFoundException extends RuntimeException {

    public NotFoundException(String message) {
        super(message);
    }
}
