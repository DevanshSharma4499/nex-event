package com.nexevent.dto;

import lombok.Getter;
import lombok.Setter;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

 
@Getter
@Setter
public class AdminPendingOrderDto {
    private UUID orderId;
    private LocalDateTime orderDate;
    private String customerName;
    private String customerEmail;
    private BigDecimal totalAmount;
}