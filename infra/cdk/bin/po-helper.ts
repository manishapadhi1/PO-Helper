#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { PoHelperStack } from '../lib/po-helper-stack.js';

const app = new cdk.App();
new PoHelperStack(app, 'PoHelperServerlessStack', {
  env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: process.env.CDK_DEFAULT_REGION || 'eu-north-1' }
});
