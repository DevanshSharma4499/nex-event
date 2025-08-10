# NexEvent: Full-Stack Event Booking Platform

**Last Updated:** August 10, 2025

#### **1. Introduction**

This repository contains the complete source code for the NexEvent application, a full-stack event booking platform. The project is divided into two main parts: a robust **Spring Boot backend** and a modern **React frontend**.

---

## **Features**

* **Role-Based Authentication:** Secure JWT-based authentication for three distinct user roles: Customer, Host, and Admin.
* **Event Management:** Hosts can create, update, manage tickets for, and upload images for their events.
* **Customer Booking Flow:** Customers can browse events, view details, purchase tickets, and see their order history.
* **Admin Panel:** Administrators have a dedicated dashboard to manage all users and events on the platform.
* **Image Storage:** Cloud-based image storage using a dedicated service like Cloudinary.
* **Email Notifications:** Asynchronous email notifications for key events like registration and order confirmation.

---

## **2. Backend Setup (Spring Boot)**

### **Prerequisites**

* Java JDK 21 or later.
* Maven 3.8 or later.
* A running MySQL server.

### **Configuration**

1.  **Database:**
    * Open the `src/main/resources/application.yaml` file.
    * Update the `spring.datasource` properties (`url`, `username`, `password`) to match your local MySQL server configuration. The application will automatically create the `eventdb` database if it doesn't exist.

2.  **Email Service (Brevo):**
    * Sign up for a free account at [Brevo.com](https://www.brevo.com/).
    * In your Brevo dashboard, go to **SMTP & API** and create a new SMTP Key.
    * In `application.yaml`, update the `spring.mail` properties with your Brevo login email (`username`) and the SMTP Key you just generated (`password`).

3.  **Image Storage (Cloudinary):**
    * Sign up for a free account at [Cloudinary.com](https://cloudinary.com/).
    * On your main dashboard, find your **Cloud Name**, **API Key**, and **API Secret**.
    * In `application.yaml`, update the `cloudinary` properties with these values.

### **Running the Backend**

1.  Open the backend project in your IDE (like STS or IntelliJ).
2.  Navigate to the `NexEventApplication.java` file.
3.  Run the file as a Java application.
4.  The server will start on `http://localhost:9090`.

---

## **3. Frontend Setup (React + Vite)**

### **Prerequisites**

* Node.js v18 or later.
* npm (comes with Node.js).

### **Installation**

1.  Open a terminal and navigate into the `nexevent-frontend` directory.
2.  Run the following command to install all the necessary packages:
    ```bash
    npm install
    ```

### **Running the Frontend**

1.  In the same terminal, run the following command to start the Vite development server:
    ```bash
    npm run dev
    ```
2.  The frontend application will be accessible at `http://localhost:5173`.

The frontend is configured to automatically connect to the backend running at `http://localhost:9090`. Ensure the backend is running before you start the frontend.
