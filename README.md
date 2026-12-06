# Vehicle Service Centre — Job Card Management System

A full-stack web application for managing end-to-end vehicle service workflows—from customer registration and service bookings to technician allocation, task-based cost estimation, and PDF job card generation.

**Tech Stack:** Angular 19 • Spring Boot 3.4 (Java 17) • MySQL 8

---

## Features
* **Workflow Management:** Track service bookings, technician assignments, and job card lifecycle stages.
* **Task-Based Billing:** Automatic cost estimation calculated from individual repair tasks.
* **Google Maps Integration:** Embedded maps and directions on customer and job card views.
* **Reporting & Alerts:** Live stage distribution chart, delayed/upcoming service alerts, global search, and downloadable PDF job cards.

---

## Prerequisites (Windows)
* **Java:** JDK 17
* **Database:** MySQL Server 8 + MySQL Workbench
* **Frontend:** Node.js 22 LTS
* **Tools:** IntelliJ IDEA Community (with bundled Maven), Git, Postman *(optional)*

---

## Getting Started

### 1. Database Setup
1. Open MySQL Workbench and connect to your local instance (default: `localhost:3306`, user: `root`).
2. Execute `database/schema.sql` to create the tables.
3. Execute `database/sample-data.sql` once to seed initial records.

### 2. Backend Setup
1. Open the `backend` folder in IntelliJ IDEA and wait for Maven to download dependencies.
2. Go to **Run > Edit Configurations**, select `VscApplication`, and add the environment variable:
   ```text
   DB_PASSWORD=<your_mysql_password>
   ```
3. Run `VscApplication`. The API will start at `http://localhost:8080/api`.

### 3. Frontend Setup
Open a terminal in the project root and run:
```bash
cd frontend
npm install
npx ng serve
```
*(Optional: Add your Google Maps API key in `frontend/src/environments/environment.ts` to enable map views.)*

Open `http://localhost:4200` in your browser.

---

## API Endpoints

### Standard CRUD Resources
Available for `customers`, `vehicles`, `service-bookings`, `technicians`, and `job-cards`:
* `GET /api/{resource}` — List all records
* `GET /api/{resource}/{id}` — Get record by ID
* `POST /api/{resource}` — Create a new record
* `PUT /api/{resource}/{id}` — Update an existing record
* `DELETE /api/{resource}/{id}` — Delete a record

### Custom Endpoints
* `PATCH /api/job-cards/{id}/status` — Transition job card status
* `GET /api/job-cards/completed` — Fetch completed job cards
* `GET /api/dashboard` — Fetch summary metrics, stage chart data, and alerts

---

## Business Rules
* **Uniqueness:** Vehicle registration numbers and business codes must be unique.
* **1-to-1 Booking Mapping:** Only one job card can be generated per service booking.
* **Status Transitions:**
  * `OPEN` → `IN_PROGRESS` or `ON_HOLD`
  * `IN_PROGRESS` → `ON_HOLD` or `COMPLETED`
  * `ON_HOLD` → `IN_PROGRESS`
  * `COMPLETED` → `DELIVERED`
* **Completion & Estimates:** All assigned tasks must be marked done before moving a job card to `COMPLETED`. When tasks exist, the total estimate equals the sum of task costs.
* **Deletion Constraints:** `COMPLETED` and `DELIVERED` job cards cannot be deleted. Records referenced by active dependencies cannot be deleted.
* **Technician Availability:** Technicians currently on leave cannot be allocated to new job cards.

---

## Database ER Diagram

```mermaid
erDiagram
    CUSTOMER ||--o{ VEHICLE : owns
    VEHICLE ||--o{ SERVICE_BOOKING : has
    SERVICE_BOOKING ||--o| JOB_CARD : generates
    TECHNICIAN ||--o{ JOB_CARD : works_on
    JOB_CARD ||--o{ JOB_TASK : contains
```
