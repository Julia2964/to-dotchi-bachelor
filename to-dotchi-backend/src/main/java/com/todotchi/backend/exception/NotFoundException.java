package com.todotchi.backend.exception;

/**
 * Thrown when a requested resource (e.g. an Account or ToDotchi) does not exist.
 * Mapped to HTTP 404 Not Found by the {@link GlobalExceptionHandler}.
 */
public class NotFoundException extends RuntimeException {

    public NotFoundException(String message) {
        super(message);
    }
}
