const API_BASE_URL = "http://localhost:9090/api";

const getAuthToken = () => localStorage.getItem("token");

// --- Public API Calls ---

export const fetchEvents = async () => {
  const response = await fetch(`${API_BASE_URL}/events`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
};

export const fetchEventById = async (eventId) => {
  if (!eventId) return Promise.resolve(null);
  const response = await fetch(`${API_BASE_URL}/events/${eventId}`);
  if (!response.ok) {
    throw new Error(`Could not fetch event with ID ${eventId}`);
  }
  return response.json();
};

export const fetchTicketTypesForEvent = async (eventId) => {
  if (!eventId) return [];
  const response = await fetch(`${API_BASE_URL}/events/${eventId}/tickets`);
  if (!response.ok) {
    throw new Error("Could not fetch ticket types");
  }
  return response.json();
};

export const fetchEventImages = async (eventId) => {
  if (!eventId) return [];
  const response = await fetch(`${API_BASE_URL}/events/${eventId}/images`);
  if (!response.ok) throw new Error("Could not fetch event images");
  return response.json();
};

// --- Authenticated API Calls ---

export const registerUser = async (userData) => {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Registration failed");
  }
  return response.json();
};

export const loginUser = async (credentials) => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Login failed");
  }
  return response.json();
};

export const createOrder = async (orderData) => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("You must be logged in to create an order.");
  }
  const response = await fetch(`${API_BASE_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(orderData),
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to create order");
  }
  return response.json();
};

export const fetchMyOrders = async () => {
  const token = getAuthToken();
  if (!token) throw new Error("User is not authenticated");
  const response = await fetch(`${API_BASE_URL}/orders`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) {
    throw new Error("Failed to fetch orders");
  }
  return response.json();
};

export const fetchMyOrderDetails = async (orderId) => {
  const token = getAuthToken();
  if (!token) throw new Error("User is not authenticated");
  const response = await fetch(`${API_BASE_URL}/orders/${orderId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) {
    throw new Error("Failed to fetch order details");
  }
  return response.json();
};

export const fetchMyHostEvents = async () => {
  const token = getAuthToken();
  if (!token) throw new Error("User is not authenticated");

  const response = await fetch(`${API_BASE_URL}/host/events`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error("Failed to fetch host events");
  return response.json();
};

export const createHostEvent = async (eventData) => {
  const token = getAuthToken();
  if (!token) throw new Error("User is not authenticated");

  const response = await fetch(`${API_BASE_URL}/host/events`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(eventData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to create event");
  }
  return response.json();
};

export const fetchHostEventById = async (eventId) => {
  const token = getAuthToken();
  if (!token) throw new Error("User is not authenticated");

  const response = await fetch(`${API_BASE_URL}/host/events/${eventId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch event details");
  }
  return response.json();
};

export const updateHostEvent = async ({ eventId, eventData }) => {
  const token = getAuthToken();
  if (!token) throw new Error("User is not authenticated");

  const response = await fetch(`${API_BASE_URL}/host/events/${eventId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(eventData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to update event");
  }
  return response.json();
};

export const fetchAllUsers = async () => {
  const token = getAuthToken();
  if (!token) throw new Error("User is not authenticated");

  const response = await fetch(`${API_BASE_URL}/admin/users`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error("Failed to fetch users");
  return response.json();
};
export const updateUserRole = async ({ userId, role }) => {
  const token = getAuthToken();
  if (!token) throw new Error("User is not authenticated");

  const response = await fetch(`${API_BASE_URL}/admin/users/${userId}/role`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ role }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to update user role");
  }
  return response.json();
};

export const createTicketType = async ({ eventId, ticketData }) => {
  const token = getAuthToken();
  if (!token) throw new Error("User is not authenticated");
  const response = await fetch(
    `${API_BASE_URL}/host/events/${eventId}/tickets`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(ticketData),
    }
  );
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to create ticket type");
  }
  return response.json();
};

/**
 * Deletes a ticket type for an event.
 */
export const deleteTicketType = async ({ eventId, ticketTypeId }) => {
  const token = getAuthToken();
  if (!token) throw new Error("User is not authenticated");
  const response = await fetch(
    `${API_BASE_URL}/host/events/${eventId}/tickets/${ticketTypeId}`,
    {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to delete ticket type");
  }
  return true;
};

/**
 * Fetches the list of attendees for an event owned by the host.
 */
export const fetchEventAttendees = async (eventId) => {
  const token = getAuthToken();
  if (!token) throw new Error("User is not authenticated");
  const response = await fetch(
    `${API_BASE_URL}/host/events/${eventId}/attendees`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  if (!response.ok) throw new Error("Failed to fetch attendees");
  return response.json();
};

export const uploadEventImage = async ({ eventId, file }) => {
  const token = getAuthToken();
  if (!token) throw new Error("User is not authenticated");

  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(
    `${API_BASE_URL}/host/events/${eventId}/images`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    }
  );

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to upload image");
  }
  return response.json();
};

/**
 * Deletes an image for an event.
 */
export const deleteEventImage = async ({ eventId, imageId }) => {
  const token = getAuthToken();
  if (!token) throw new Error("User is not authenticated");
  const response = await fetch(
    `${API_BASE_URL}/host/events/${eventId}/images/${imageId}`,
    {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to delete image");
  }
  return true;
};
export const fetchReviewsForEvent = async (eventId) => {
  if (!eventId) return [];
  const response = await fetch(`${API_BASE_URL}/events/${eventId}/reviews`);
  if (!response.ok) {
    throw new Error("Could not fetch reviews");
  }
  return response.json();
};

export const createReview = async ({ eventId, reviewData }) => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("You must be logged in to post a review.");
  }

  const response = await fetch(`${API_BASE_URL}/events/${eventId}/reviews`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(reviewData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to post review");
  }
  return response.json();
};

export const fetchAllEventsAsAdmin = async () => {
  const token = getAuthToken();
  if (!token) throw new Error("User is not authenticated");

  const response = await fetch(`${API_BASE_URL}/admin/events`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error("Failed to fetch events");
  return response.json();
};

export const updateEventStatusAsAdmin = async ({ eventId, status }) => {
  const token = getAuthToken();
  if (!token) throw new Error("User is not authenticated");

  const response = await fetch(
    `${API_BASE_URL}/admin/events/${eventId}/status`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    }
  );

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to update event status");
  }
  return response.json();
};

export const fetchPendingOrdersForEvent = async (eventId) => {
  const token = getAuthToken();
  if (!token) throw new Error("User is not authenticated");

  const response = await fetch(
    `${API_BASE_URL}/admin/events/${eventId}/pending-orders`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  if (!response.ok) throw new Error("Failed to fetch pending orders");
  return response.json();
};

export const markOrderAsPaid = async (orderId) => {
  const token = getAuthToken();
  if (!token) throw new Error("User is not authenticated");

  const response = await fetch(
    `${API_BASE_URL}/admin/orders/${orderId}/mark-as-paid`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to mark order as paid");
  }

  return response.json();
};
export const createRazorpayOrder = async (orderId) => {
  const token = getAuthToken();
  if (!token) throw new Error("User is not authenticated");

  const response = await fetch(
    `${API_BASE_URL}/orders/${orderId}/create-razorpay-order`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to create Razorpay order");
  }
  return response.json();
};

export const searchEvents = async (query) => {
  if (!query) {
    return fetchEvents();ts
  }

  const response = await fetch(`${API_BASE_URL}/events/search?query=${encodeURIComponent(query)}`);
  if (!response.ok) {
    throw new Error('Failed to search for events');
  }
  return response.json();
};
