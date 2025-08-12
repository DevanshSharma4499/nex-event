// --- File: src/main/java/com/nexevent/config/OpenApiConfig.java ---
package com.nexevent.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

 
@Configuration
@OpenAPIDefinition(info = @Info(title = "NexEvent API", version = "v1", description = "API documentation for the NexEvent platform."))
public class OpenApiConfig {

     
    @Bean
    public OpenAPI customOpenAPI() {
        final String securitySchemeName = "Bearer Authentication";
        return new OpenAPI()
                // Add a global security requirement. This adds the lock icon to all endpoints.
                .addSecurityItem(new SecurityRequirement().addList(securitySchemeName))
                // Define the security scheme component.
                .components(
                        new Components()
                                .addSecuritySchemes(securitySchemeName,
                                        new SecurityScheme()
                                                .name(securitySchemeName)
                                                .type(SecurityScheme.Type.HTTP) // The type is HTTP.
                                                .scheme("bearer") // The scheme is "bearer".
                                                .bearerFormat("JWT") // The format is JWT.
                                )
                );
    }
}
