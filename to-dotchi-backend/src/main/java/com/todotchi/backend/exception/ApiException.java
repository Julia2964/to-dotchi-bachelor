package com.todotchi.backend.exception;

import org.springframework.http.HttpStatus;

/**
 * Base class for API errors that carry the HTTP status to return
 * and a message describing the error.
 */
public abstract class ApiException extends RuntimeException {

    private final HttpStatus status;

    protected ApiException(HttpStatus status, String message) {
        super(message);
        this.status = status;
    }

    public HttpStatus getStatus() {
        return status;
    }
}
