# PO Helper Requirement Specification

## Product goal

Build a web application that helps a product owner collect insights from tracked Jira epics/comments, review and expand those insights, organize roadmap context, and generate copy-paste-ready Jira epic drafts.

## Source wireframes

The supplied wireframes show four persistent tabs: **Home**, **Insights**, **Roadmap**, and **JIRA**. They include a scrollable insight list, expandable insight rows, a plus/add affordance, a list of tracked Jira epics, and a Jira generation screen with prompt/template selection, submit/create buttons, and generated output fields.

## Functional requirements

### Navigation

- The app shall provide persistent top navigation for Home, Insights, Roadmap, and JIRA.
- The active tab shall be visually highlighted.
- The app shall be implemented as a React single-page application.

### Insights

- The app shall list insights pulled from comments of Jira epics chosen for tracking.
- Each insight shall display an identifier, a tag, a title, and a short summary.
- A user shall be able to expand an insight to see the full description, source Jira epic, and source comment identifier.
- A user shall be able to create a manual insight using the add action.
- The insights list shall support scrolling.

### Jira epics

- The app shall list Jira epics chosen for tracking.
- Each epic shall include Jira key, project key, title, status, and linked insight identifiers.
- The app shall support tracking epics from an IUVB INT-style project context.

### Jira epic generation

- The app shall allow the user to select a prompt/template and enter a product prompt.
- The app shall generate a structured Jira epic draft with:
  - Title
  - Summary
  - Summary with why
  - Goals
  - Approach
  - KPIs
  - Definition of done
- The generated draft shall be copy-paste-ready.
- A future integration shall create Jira epics directly through the Jira REST API.

### Roadmap

- The app shall display tracked epics grouped by status as a lightweight roadmap.
- Roadmap items shall show linked insight count.

## Non-functional requirements

- Backend services shall be Java Spring Boot services built with Maven.
- SQLite shall be used for local persistence when a database is needed.
- Local development shall run with Docker Compose.
- Unit tests shall cover backend and frontend behavior.
- Selenium tests shall cover the main user journey in a browser.
- Deployment architecture shall be documented as diagrams-as-code.
- AWS infrastructure shall be defined with CDK.
- GitHub Actions shall validate backend, frontend, e2e, Docker, and CDK synthesis readiness.

## Initial MVP scope

The first increment implements a complete local MVP with seeded data and deterministic generation. Jira API calls are represented by service boundaries and replaceable adapters so credentials are not required for local development.
