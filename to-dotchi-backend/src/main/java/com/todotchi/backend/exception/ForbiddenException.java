package com.todotchi.backend.exception;

/**
 * Thrown if the logged-in user accesses a resource that belongs to another user.
 * Returned as HTTP 403 by {@link GlobalExceptionHandler}.
 */
public class ForbiddenException extends RuntimeException {

    public ForbiddenException(String message) {
        super(message);
    }
}
