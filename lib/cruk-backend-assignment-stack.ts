import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as path from 'path';
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class CrukBackendAssignmentStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // The code that defines your stack goes here

    new lambda.Function(this, 'CrukBackendAssignmentFunction', {
      functionName: 'cruk-backend-assignment',
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '../lambda')),
    });

    // example resource
    // const queue = new sqs.Queue(this, 'CrukBackendAssignmentQueue', {
    //   visibilityTimeout: cdk.Duration.seconds(300)
    // });
  }
}
