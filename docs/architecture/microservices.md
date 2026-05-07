# PO Helper Microservice Architecture

```mermaid
flowchart LR
  User[Product Owner] --> SPA[React SPA]
  SPA --> Api[API Gateway / BFF]
  Api --> Insight[Insight Service]
  Api --> Jira[Jira Tracking Service]
  Api --> Gen[Generation Service]
  Insight --> InsightDb[(SQLite local / DynamoDB cloud)]
  Jira --> JiraApi[Jira REST API]
  Gen --> Model[LLM provider or deterministic template engine]
  Jira --> EventBus[(Domain Events)]
  Insight --> EventBus
  Gen --> EventBus
```

## Service boundaries

- **API Gateway / BFF**: Public HTTP surface for the React app, CORS, route aggregation, auth handoff.
- **Insight Service**: Stores insights, tags, identifiers, source epic/comment references, and expansion data.
- **Jira Tracking Service**: Tracks selected Jira epics and owns future Jira REST integration.
- **Generation Service**: Turns a prompt/template into Jira-ready epic content.
- **Roadmap Query**: Read model grouping epics by status/timeline and linking insights.

## Current MVP implementation

The initial code ships as one Spring Boot deployable (`po-helper-api`) with packages aligned to the service boundaries above. That keeps the MVP easy to run locally while preserving extraction paths into separate services as throughput, deployment, or ownership boundaries grow.

## Data strategy

- Local: SQLite through Spring Data JPA.
- Cloud serverless target: DynamoDB tables per bounded context, or Aurora Serverless if SQL querying becomes important.
- Events: EventBridge for future insight-created / epic-generated / epic-tracked events.
