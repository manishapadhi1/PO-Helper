import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as apigwv2 from 'aws-cdk-lib/aws-apigatewayv2';
import * as cloudfront from 'aws-cdk-lib/aws-cloudfront';
import * as origins from 'aws-cdk-lib/aws-cloudfront-origins';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as events from 'aws-cdk-lib/aws-events';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as secretsmanager from 'aws-cdk-lib/aws-secretsmanager';

export class PoHelperStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const siteBucket = new s3.Bucket(this, 'FrontendBucket', {
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      encryption: s3.BucketEncryption.S3_MANAGED,
      removalPolicy: cdk.RemovalPolicy.RETAIN
    });

    const insights = new dynamodb.Table(this, 'InsightsTable', {
      partitionKey: { name: 'id', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.RETAIN
    });

    const epics = new dynamodb.Table(this, 'EpicsTable', {
      partitionKey: { name: 'jiraKey', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.RETAIN
    });

    const jiraSecret = new secretsmanager.Secret(this, 'JiraCredentials', {
      description: 'Jira API credentials for PO Helper'
    });

    const bus = new events.EventBus(this, 'PoHelperEvents');

    const apiFunction = new lambda.Function(this, 'PoHelperApiFunction', {
      runtime: lambda.Runtime.JAVA_21,
      handler: 'com.pohelper.api.LambdaHandler::handleRequest',
      code: lambda.Code.fromAsset('../../services/po-helper-api/target/po-helper-api-0.1.0.jar'),
      memorySize: 1024,
      timeout: cdk.Duration.seconds(30),
      environment: {
        INSIGHTS_TABLE: insights.tableName,
        EPICS_TABLE: epics.tableName,
        EVENT_BUS_NAME: bus.eventBusName,
        JIRA_SECRET_ARN: jiraSecret.secretArn
      }
    });

    insights.grantReadWriteData(apiFunction);
    epics.grantReadWriteData(apiFunction);
    jiraSecret.grantRead(apiFunction);
    bus.grantPutEventsTo(apiFunction);

    const httpApi = new apigwv2.CfnApi(this, 'HttpApi', {
      name: 'po-helper-api',
      protocolType: 'HTTP',
      corsConfiguration: {
        allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        allowOrigins: ['*'],
        allowHeaders: ['content-type', 'authorization']
      }
    });

    const distribution = new cloudfront.Distribution(this, 'Distribution', {
      defaultBehavior: { origin: origins.S3BucketOrigin.withOriginAccessControl(siteBucket) }
    });

    new cdk.CfnOutput(this, 'FrontendBucketName', { value: siteBucket.bucketName });
    new cdk.CfnOutput(this, 'DistributionDomainName', { value: distribution.distributionDomainName });
    new cdk.CfnOutput(this, 'HttpApiId', { value: httpApi.ref });
  }
}
