package com.todotchi.backend.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import javax.persistence.EntityNotFoundException;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.logging.Logger;

/**
 * Central error handling for the REST API.
 * Maps exceptions to HTTP status codes and returns a consistent JSON body
 * containing the HTTP status and an error message.
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger logger = Logger.getLogger(GlobalExceptionHandler.class.getName());

    /**
     * Handles requests for resources that do not exist.
     *
     * @param ex the thrown NotFoundException
     * @return 404 Not Found with a JSON error body
     */
    @ExceptionHandler(NotFoundException.class)
    public ResponseEntity<Map<String, Object>> handleNotFound(NotFoundException ex) {
        return buildResponse(HttpStatus.NOT_FOUND, ex.getMessage());
    }

    /**
     * Handles requests for resources that do not belong to the logged-in user.
     *
     * @param ex the thrown ForbiddenException
     * @return 403 Forbidden with a JSON error body
     */
    @ExceptionHandler(ForbiddenException.class)
    public ResponseEntity<Map<String, Object>> handleForbidden(ForbiddenException ex) {
        return buildResponse(HttpStatus.FORBIDDEN, ex.getMessage());
    }

    /**
     * Handles invalid requests, e.g. feeding a ToDotchi that is not hungry
     * or not having enough coins.
     *
     * @param ex the thrown IllegalArgumentException
     * @return 400 Bad Request with a JSON error body
     */
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Map<String, Object>> handleBadRequest(IllegalArgumentException ex) {
        return buildResponse(HttpStatus.BAD_REQUEST, ex.getMessage());
    }

    /**
     * Handles missing referenced entities, e.g. clothing items that do not exist.
     *
     * @param ex the thrown EntityNotFoundException
     * @return 404 Not Found with a JSON error body
     */
    @ExceptionHandler(EntityNotFoundException.class)
    public ResponseEntity<Map<String, Object>> handleEntityNotFound(EntityNotFoundException ex) {
        return buildResponse(HttpStatus.NOT_FOUND, ex.getMessage());
    }

    /**
     * Builds the consistent JSON error response.
     *
     * @param status  HTTP status to return
     * @param message error message
     * @return ResponseEntity with a JSON body containing status and message
     */
    private ResponseEntity<Map<String, Object>> buildResponse(HttpStatus status, String message) {
        logger.warning("Returning " + status.value() + " (" + status.getReasonPhrase() + "): " + message);

        Map<String, Object> body = new LinkedHashMap<>();
        body.put("status", status.value());
        body.put("error", status.getReasonPhrase());
        body.put("message", message);

        return ResponseEntity.status(status).body(body);
    }
}
