# Vehicle Service Centre Job Card Management System
Angular 19 + Spring Boot 3.4 (Java 17) + MySQL 8

## Install (Windows)
JDK 17, MySQL Server 8 + Workbench, Node.js 22 LTS, IntelliJ IDEA Community (includes Maven), Postman, Git.

## Run
1. Database: in MySQL Workbench run `database/schema.sql`, then `database/sample-data.sql` (once).
2. Backend: open the `backend` folder in IntelliJ, let Maven download libraries.
   In Run > Edit Configurations for `VscApplication`, add environment variable `DB_PASSWORD=<your MySQL password>`.
   Run it. API: http://localhost:8080/api
3. Frontend (Command Prompt):
       cd frontend
       npm install
       npx ng serve
   Open http://localhost:4200

## API
For customers, vehicles, service-bookings, technicians, job-cards:
GET /api/{name}, GET /api/{name}/{id}, POST, PUT /{id}, DELETE /{id}
Also: PATCH /api/job-cards/{id}/status, GET /api/job-cards/completed, GET /api/dashboard

## Rules
- Registration number and business codes are unique.
- One job card per booking.
- OPEN -> IN_PROGRESS or ON_HOLD; IN_PROGRESS -> ON_HOLD or COMPLETED; ON_HOLD -> IN_PROGRESS; COMPLETED -> DELIVERED.
- All tasks must be done before completion. With tasks, the estimate is their total.
- Completed/delivered job cards cannot be deleted; referenced records cannot be deleted.
- Technicians on leave cannot be newly allocated.

## Additional features
Google Maps integration (map and directions on customer and job card pages), job card PDF download, live stage chart, delayed/upcoming alerts, search.

Optional: put a Google Maps Embed API key in `frontend/src/app/core/config.ts` (never commit it). Without a key the keyless Google Maps embed is used.

## ER diagram
```mermaid
erDiagram
  CUSTOMER ||--o{ VEHICLE : owns
  VEHICLE ||--o{ SERVICE_BOOKING : has
  SERVICE_BOOKING ||--o| JOB_CARD : generates
  TECHNICIAN ||--o{ JOB_CARD : works_on
```
