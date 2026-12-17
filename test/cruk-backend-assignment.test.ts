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

test('handler thanks users with at least two donations', async () => {
  const { handler } = require('../lambda/donate.js') as {
    handler: (event: { pathParameters?: { id?: string } }) => Promise<{
      statusCode: number;
      headers: { 'Content-Type': string };
      body: string;
    }>;
  };

  await expect(handler({ pathParameters: { id: '2' } }))
    .resolves.toMatchObject({ statusCode: 200, body: 'Thank you for your donation!' });
  await expect(handler({ pathParameters: { id: '1' } }))
    .resolves.toMatchObject({ statusCode: 200, body: 'hello' });
  await expect(handler({ pathParameters: { id: '999' } }))
    .resolves.toMatchObject({ statusCode: 200, body: 'hello' });
});
