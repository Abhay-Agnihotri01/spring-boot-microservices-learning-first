# 🏋️ Fitness Microservices Architecture

A high-performance, scalable fitness tracking system built on a **Spring Boot 4.0** microservices architecture. This project leverages modern cloud-native patterns like service discovery, centralized configuration, and event-driven communication to provide a robust backend for a React-based fitness dashboard.

---

## 🏗️ System Architecture

The following diagram illustrates the high-level architecture of the system:

```mermaid
graph TD
    subgraph "Frontend Layer"
        FE["React Frontend (Vite)"]
    end

    subgraph "API Gateway Layer"
        GW["Spring Cloud Gateway (8080)"]
    end

    subgraph "Infrastructure Services"
        EU["Eureka Server (8761)"]
        CS["Config Server (8888)"]
    end

    subgraph "Functional Microservices"
        US["User Service (PostgreSQL)"]
        AS["Activity Service (MongoDB)"]
        AI["AI Service (MongoDB)"]
    end

    subgraph "Communication & Events"
        KF["Kafka (Event Bus)"]
    end

    FE -->|API Requests| GW
    GW -->|Route| US
    GW -->|Route| AS
    GW -->|Route| AI

    US & AS & AI & GW -.->|Register| EU
    US & AS & AI & GW -.->|Fetch Config| CS

    AS -->|Produce Events| KF
    KF -->|Consume Events| AI
```

---

## 🚀 Key Features

-   **Microservices Architecture**: Decoupled services for user management, activity tracking, and AI-driven insights.
-   **Service Discovery**: Fully integrated with **Netflix Eureka** for dynamic service registration and discovery.
-   **Centralized Configuration**: Managed by **Spring Cloud Config Server**.
-   **Event-Driven Communication**: Real-time activity processing using **Apache Kafka**.
-   **Unified API Gateway**: Secure and centralized entry point using **Spring Cloud Gateway**.
-   **Cross-Platform Data Persistence**: Utilizes both RDBMS (**PostgreSQL**) and NoSQL (**MongoDB**) for optimal data storage.
-   **Modern Frontend**: Built with **React 19**, **MUI (Material UI)**, and **Redux Toolkit**.
-   **OAuth2 / OpenID Connect**: Secure authentication flow with PKCE support in the frontend.

---

## 🛠️ Technology Stack

### Backend (Java 21/25)
-   **Framework**: Spring Boot 4.x, Spring Cloud 2025.1.0
-   **Security**: Spring Security (OAuth2 Resource Server)
-   **Messaging**: Apache Kafka
-   **Databases**: PostgreSQL (JPA/Hibernate), MongoDB
-   **Tools**: Lombok, Maven

### Frontend (JavaScript/React)
-   **Framework**: React 19 + Vite
-   **State Management**: Redux Toolkit
-   **UI library**: Material UI (MUI)
-   **API Client**: Axios
-   **Routing**: React Router 7

---

## 📦 Service Breakdown

| Service | Responsibility | Port | Stack |
| :--- | :--- | :--- | :--- |
| `eureka` | Service Registration & Discovery | 8761 | Spring Cloud Netflix |
| `configserver` | Centralized Configuration Management | 8888 | Spring Cloud Config |
| `gateway` | API Gateway & Security | 8080 | Spring Cloud Gateway |
| `userservice` | User Profiles & Authentication | Variable | JPA, PostgreSQL |
| `activityservice` | Workout & Activity Logging | Variable | MongoDB, Kafka Producer |
| `aiservice` | Activity Analysis & Recommendations | Variable | MongoDB, Kafka Consumer |

---

## 🚦 Getting Started

### Prerequisites
-   **Java 21 or higher**
-   **Node.js 18+ & NPM**
-   **Maven**
-   **Kafka** (running instance)
-   **MongoDB & PostgreSQL** (running instances)

### Step 1: Infrastructure
Start the core services first:
1.  Run `eureka` application.
2.  Run `configserver` application.

### Step 2: Microservices
Start the functional services:
1.  Run `userservice`.
2.  Run `activityservice`.
3.  Run `aiservice`.
4.  Run `gateway`.

### Step 3: Frontend
Navigate to `fitness-microservice-frontend`:
```bash
npm install
npm run dev
```

---

## 🛡️ API Endpoints (via Gateway)

-   `GET /api/activities`: Fetch all workout activities.
-   `POST /api/activities`: Log a new fitness activity.
-   `GET /api/recommendations/activity/{id}`: Get AI-powered insights for a specific activity.

---

## 🤝 Contributing

1.  Fork the Project.
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the Branch (`git checkout origin feature/AmazingFeature`).
5.  Open a Pull Request.

---
*Created with ❤️ for the Fitness Community.*
