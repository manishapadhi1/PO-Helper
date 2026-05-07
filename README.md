# PO Helper

PO Helper is a product-owner assistant for tracking insights from Jira epics/comments, expanding insight details, and generating Jira-ready epic drafts.

## Stack

- Java Spring Boot + Maven backend
- SQLite persistence
- React frontend
- Docker / Docker Compose local runtime
- Selenium browser tests
- AWS CDK serverless deployment design

## Quick start

```bash
docker compose up --build
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:8080/api

## Local verification

```bash
# Backend tests without local Java/Maven
docker run --rm -v "$PWD/services/po-helper-api:/workspace" -w /workspace maven:3.9-eclipse-temurin-21 mvn test

# Frontend tests/build
cd frontend && npm install && npm test -- --run && npm run build
```

## Requirements and architecture

- Requirements: [`docs/requirements.md`](docs/requirements.md)
- Microservice architecture: [`docs/architecture/microservices.md`](docs/architecture/microservices.md)
- Serverless AWS architecture: [`docs/architecture/serverless-aws.md`](docs/architecture/serverless-aws.md)
