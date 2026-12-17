import * as cdk from 'aws-cdk-lib/core';
import { Template } from 'aws-cdk-lib/assertions';
import { CrukBackendAssignmentStack } from '../lib/cruk-backend-assignment-stack';

test('creates a project-named Lambda with an asset handler', () => {
  const app = new cdk.App();
  const stack = new CrukBackendAssignmentStack(app, 'TestStack');
  const template = Template.fromStack(stack);

  template.hasResourceProperties('AWS::Lambda::Function', {
    FunctionName: 'cruk-backend-assignment',
    Runtime: 'nodejs22.x',
    Handler: 'index.handler',
  });
});

test('handler returns hello', async () => {
  const { handler } = require('../lambda/donate.js') as {
    handler: () => Promise<string>;
  };

  await expect(handler()).resolves.toBe('hello');
});
