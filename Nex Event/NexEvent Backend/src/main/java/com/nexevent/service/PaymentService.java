package com.nexevent.service;


import com.nexevent.dto.PaymentIntentDto; // Updated DTO
import com.nexevent.entities.User;
import com.stripe.exception.StripeException;

import java.util.UUID;

public interface PaymentService {

     
    PaymentIntentDto createPaymentIntent(UUID orderId, User customer);
    
     
    void handlePaymentSucceeded(String payload, String sigHeader) throws StripeException;
}