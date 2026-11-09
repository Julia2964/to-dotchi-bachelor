# To-Dotchi

To-Dotchi is more than just a to-do list – it's your virtual companion on the path to greater productivity!
Manage your own To-Dotchi by tracking daily tasks and habits like drinking water or studying.
Every completed to-do earns you valuable coins that you can exchange for delicious food, refreshing drinks, or cool new features for your To-Dotchi.
Turn your daily routines into a playful adventure and stay motivated like never before!

This repository is a continuation of the original semester project
([Julia2964/To-Dotchi](https://github.com/Julia2964/To-Dotchi)) and is maintained as part of a bachelor's thesis.

## Tech stack

- Frontend: React, Ionic, Vite, TypeScript
- Backend: Spring Boot 2.5, Java 17
- Database: PostgreSQL
- Authentication: Firebase (frontend), JWT (backend)
- Docker

## Requirements

- Docker
- JDK 17 (for local backend development)
- Node.js 20 or newer (for local frontend development)

## Run with Docker

```bash
docker compose up --build
```

The app is available at http://localhost:8080.

To reset the database:
```bash
docker compose down -v
```

## Local development

Start the database:
```bash
docker compose -f docker-compose.db.yml up
```

Start the backend:
```bash
cd to-dotchi-backend
./mvnw spring-boot:run
```

Start the frontend (http://localhost:5173):
```bash
cd to-dotchi-frontend
npm install
npm run dev
```

## Test user

Log in with `testuser@example.com` and password `testuser`.
Login in the frontend requires an internet connection (Firebase).

## Tests

Backend (uses an H2 in-memory database, no running PostgreSQL needed):
```bash
cd to-dotchi-backend
./mvnw test
```

Frontend:
```bash
cd to-dotchi-frontend
npm run lint
npm run build
npm run test.unit -- --run
npx cypress run    # requires the dev server (npm run dev) to be running
```

## Known limitations

- Dependencies have not been updated; `npm audit` reports known vulnerabilities.
- ESLint reports a few warnings (React hook dependencies, fast refresh).

## Team

Original semester project by:
- Julia Herold
- Pia Schweizer
- Sophie Barke
- Emma Ehm
### Java Spring template project

This project is based on a GitLab [Project Template](https://docs.gitlab.com/ee/gitlab-basics/create-project.html).

Improvements can be proposed in the [original project](https://gitlab.com/gitlab-org/project-templates/spring).
