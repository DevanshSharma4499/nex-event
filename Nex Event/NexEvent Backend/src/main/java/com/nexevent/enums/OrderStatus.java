package com.nexevent.enums;

public enum OrderStatus {

	    PENDING,    // The order has been created but not yet paid.
	    COMPLETED,
	    CANCELLED,  // The order has been cancelled by the user or system.
	    FAILED      // The payment for the order has failed.
}

