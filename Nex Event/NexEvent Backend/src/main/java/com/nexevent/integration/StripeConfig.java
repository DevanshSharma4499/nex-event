package com.nexevent.integration;

import com.stripe.Stripe;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

@Configuration
public class StripeConfig {

    // Injects the stripe.secret.key from your application.yaml
    @Value("${stripe.secret.key}")
    private String secretKey;

    // @PostConstruct ensures this method runs after the bean has been initialized.
    @PostConstruct
    public void initStripe() {
        Stripe.apiKey = secretKey;
    }
}