import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as nodejs from 'aws-cdk-lib/aws-lambda-nodejs';
import * as path from 'path';
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class CrukBackendAssignmentStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // The code that defines your stack goes here

    const donationFunction = new nodejs.NodejsFunction(this, 'CrukBackendAssignmentFunction', {
      functionName: 'cruk-backend-assignment',
      runtime: lambda.Runtime.NODEJS_22_X,
      entry: path.join(__dirname, '../lambda/donate.js'),
      handler: 'handler',
    });

    const api = new apigateway.RestApi(this, 'DonationApi');
    api.root
      .addResource('donate')
      .addMethod('GET', new apigateway.LambdaIntegration(donationFunction));

    // example resource
    // const queue = new sqs.Queue(this, 'CrukBackendAssignmentQueue', {
    //   visibilityTimeout: cdk.Duration.seconds(300)
    // });
  }
}
