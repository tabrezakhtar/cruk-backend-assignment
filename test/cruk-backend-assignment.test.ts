import * as cdk from 'aws-cdk-lib/core';
import { Template } from 'aws-cdk-lib/assertions';
import { CrukBackendAssignmentStack } from '../lib/cruk-backend-assignment-stack';

const app = new cdk.App();
const stack = new CrukBackendAssignmentStack(app, 'TestStack');
const template = Template.fromStack(stack);

test('creates the API, Lambda, and SNS topic', () => {
  template.resourceCountIs('AWS::ApiGateway::RestApi', 1);
  template.resourceCountIs('AWS::Lambda::Function', 1);
  template.resourceCountIs('AWS::SNS::Topic', 1);
});

test('configures a Node.js Lambda and POST API method', () => {
  template.hasResourceProperties('AWS::Lambda::Function', {
    Runtime: 'nodejs22.x',
  });
  template.hasResourceProperties('AWS::ApiGateway::Method', {
    HttpMethod: 'POST',
  });
});
