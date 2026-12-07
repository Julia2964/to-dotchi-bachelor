package com.todotchi.backend.exception;

import org.springframework.http.HttpStatus;

/**
 * Thrown when a user tries to access a resource that does not belong to them.
 * Mapped to HTTP 403 Forbidden.
 */
public class ForbiddenAccessException extends ApiException {

    public ForbiddenAccessException(String message) {
        super(HttpStatus.FORBIDDEN, message);
    }
}
