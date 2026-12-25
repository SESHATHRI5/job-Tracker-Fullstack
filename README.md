# Job Tracker — Spring Boot + React

A full-stack job application tracker built by Seshathri S to manage junior developer job applications.

## Features
- Add, view, update and delete job applications (CRUD)
- Track company, role, status, applied date and notes
- Filter applications by status
- REST API with Spring Boot + Spring Data JPA
- React frontend with a clean dashboard UI

## Tech Stack
- Backend: Java 17, Spring Boot 3, Spring Web, Spring Data JPA, H2 Database
- Frontend: React.js (Vite), CSS
- Tools: Maven, Git, Postman

## Run Backend
```bash
cd backend
mvn spring-boot:run
```
API runs at `http://localhost:8080/api/applications`

## Run Frontend
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal.

## API
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/applications | List all applications |
| POST | /api/applications | Create application |
| PUT | /api/applications/{id} | Update application |
| DELETE | /api/applications/{id} | Delete application |

## Resume Bullet
Built a full-stack job application tracker using Spring Boot REST APIs, Spring Data JPA and React.js with CRUD operations, status filtering and a responsive dashboard UI.
