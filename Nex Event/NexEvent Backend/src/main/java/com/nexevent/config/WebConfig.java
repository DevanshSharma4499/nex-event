// --- File: src/main/java/com/nexevent/config/WebConfig.java ---
package com.nexevent.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

 
@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**") // Apply CORS to all API endpoints
                // This is the URL of your Vite React development server.
                .allowedOrigins("http://localhost:5173")
                // Allow the most common HTTP methods.
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                // Allow all headers.
                .allowedHeaders("*")
                // Allow credentials (like cookies, if you were using them).
                .allowCredentials(true);
    }
}