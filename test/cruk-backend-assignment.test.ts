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
    handler: (event: { queryStringParameters?: { userId?: string } }) => Promise<{
      statusCode: number;
      headers: { 'Content-Type': string };
      body: string;
    }>;
  };

  const { incrementDonationCount } = require('../lambda/users.ts') as {
    incrementDonationCount: (id: string) => unknown;
  };
  incrementDonationCount('2');

  await expect(handler({ queryStringParameters: { userId: '2' } }))
    .resolves.toMatchObject({ statusCode: 200, body: 'Thank you for your donation!' });
  await expect(handler({ queryStringParameters: { userId: '1' } }))
    .resolves.toMatchObject({ statusCode: 200, body: 'hello' });
  await expect(handler({ queryStringParameters: { userId: '999' } }))
    .resolves.toMatchObject({ statusCode: 200, body: 'hello' });
});
