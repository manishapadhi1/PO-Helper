# AWS Serverless Deployment Architecture

```mermaid
flowchart TB
  Dev[Developer] --> GitHub[GitHub Repository]
  GitHub --> Actions[GitHub Actions]
  Actions --> CDK[AWS CDK Synth/Deploy]
  User[Product Owner] --> CloudFront[CloudFront]
  CloudFront --> S3[S3 React Static Site]
  User --> ApiGw[API Gateway HTTP API]
  ApiGw --> LambdaBff[Java Lambda: PO Helper API]
  LambdaBff --> DynamoInsights[(DynamoDB Insights)]
  LambdaBff --> DynamoEpics[(DynamoDB Epics)]
  LambdaBff --> Secrets[Secrets Manager Jira Credentials]
  LambdaBff --> Jira[Jira REST API]
  LambdaBff --> EventBridge[EventBridge]
  EventBridge --> Generator[Lambda Generation Worker]
  Generator --> DynamoDrafts[(DynamoDB Epic Drafts)]
```

## Deployment notes

- React is built into static assets and deployed to S3 behind CloudFront.
- API Gateway exposes `/api/*` routes to Java Lambda handlers.
- DynamoDB replaces SQLite in cloud mode.
- Secrets Manager stores Jira URL/token and optional generation provider credentials.
- GitHub Actions runs tests, builds artifacts, runs `cdk synth`, and can deploy using OIDC once AWS role secrets are configured.
