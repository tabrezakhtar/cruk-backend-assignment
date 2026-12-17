import { Stack, StackProps } from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { LambdaIntegration, RestApi } from 'aws-cdk-lib/aws-apigateway';
import { Runtime } from 'aws-cdk-lib/aws-lambda';
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs';
import { Topic } from 'aws-cdk-lib/aws-sns';
import * as path from 'path';
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class CrukBackendAssignmentStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

        const thankYouTopic = new Topic(this, 'ThankYouTopic');

        const donateFunction = new NodejsFunction(this, 'DonateFunction', {
            runtime: Runtime.NODEJS_22_X,
            entry: path.join(__dirname, '../lambda/donate.ts'),
            handler: 'handler',
            environment: {
                THANK_YOU_TOPIC_ARN: thankYouTopic.topicArn,
                MOCK_SNS: 'false',
            },
        });
        thankYouTopic.grantPublish(donateFunction);

        const api = new RestApi(this, 'DonateApi', {
            defaultCorsPreflightOptions: {
                allowOrigins: ['*'],
                allowMethods: ['POST', 'OPTIONS'],
            },
        });

        api.root
            .addResource('users')
            .addResource('{id}')
            .addResource('donations')
            .addMethod('POST', new LambdaIntegration(donateFunction));
  }
}
