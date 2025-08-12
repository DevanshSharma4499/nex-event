package com.nexevent.dto;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.UUID;

 
@Getter
@Setter
public class TicketPurchaseDto {
    private UUID ticketPurchaseId;
    private String ticketTypeName; // e.g., "VIP", "General Admission"
    private Integer quantity;
    private BigDecimal unitPriceAtPurchase;
    private String ticketCode;
}