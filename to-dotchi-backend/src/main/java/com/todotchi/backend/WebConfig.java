package com.todotchi.backend;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.*;

/**
 * Configuration class for setting up Cross-Origin Resource Sharing (CORS) settings.
 * This configuration allows the frontend to communicate with the backend.
 */

@Configuration
public class WebConfig implements WebMvcConfigurer {

    /**
     * Configures CORS mappings for the application.
     * <p>
     * This method allows requests from "http://localhost:8100"(Docker) and
     * "http://localhost:5173" (Vite dev server) with any header
     * Supports common HTTP methods.
     * Credentials such as cookies or authorization headers are also permitted.
     *
     * @param registry the {@link CorsRegistry} to configure
     */

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
                .allowedOrigins("http://localhost:8080", "http://localhost:5173")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
}