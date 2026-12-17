# Donate

A small AWS service that records donations for a user. When a user has made 2 or more donations, a thank you message is published to an SNS topic.

Built with Node.js, TypeScript and AWS CDK. Runs as an API Gateway endpoint backed by a Lambda function. Users are fake and held in an in-memory store (node-cache), so counts reset when the Lambda restarts.

## API

POST /users/{id}/donations

Adds one donation for the user. The id must be a number.

Response 200: { "id": "2", "donationCount": 2 }
Response 400: id is not a number
Response 404: user not found
Response 500: unexpected error

Seeded users: 1 (0 donations), 2 (1 donation), 3 (5 donations).

## Install

    npm install

## Test

    npm test

## Run locally

Requires Docker and the AWS SAM CLI.

In terminal 1, from the project root:

    npx cdk synth --quiet
    sam local start-api -t .\cdk.out\CrukBackendAssignmentStack.template.json --warm-containers EAGER --env-vars .\env.json

In terminal 2, send a request:

    curl.exe -i -X POST "http://127.0.0.1:3000/users/1/donations"

Other useful requests:

    # user 2: 1 -> 2, triggers the thank-you notification
    curl.exe -i -X POST "http://127.0.0.1:3000/users/2/donations"

    # unknown user, expect 404
    curl.exe -i -X POST "http://127.0.0.1:3000/users/999/donations"

env.json sets MOCK_SNS to "true", so the thank you message is logged instead of sent to SNS.
Add --debug to the sam local start-api command to see detailed Lambda logs.

## Other commands

    npm run build     type-check
    npx cdk synth     print the CloudFormation template