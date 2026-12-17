import { PublishCommand, SNSClient } from '@aws-sdk/client-sns';
import type { User } from './users';

const sns = new SNSClient({});

export async function sendThankYou(user: User): Promise<boolean> {
    const message = `Thank you for your ${user.donationCount} donations, user ${user.id}!`;
console.log("MOCK_SNS:", process.env.MOCK_SNS)
    if (process.env.MOCK_SNS === 'true') {
        console.log('[MOCK SNS] publish:', message);
        return true;
    }

    const topicArn = process.env.THANK_YOU_TOPIC_ARN;
    if (!topicArn) {
        console.error('THANK_YOU_TOPIC_ARN is not set; message not sent', { userId: user.id });
        return false;
    }

    try {
        await sns.send(
            new PublishCommand({
                TopicArn: topicArn,
                Message: message,
            }),
        );
        return true;
    } catch (err) {
        console.error('Failed to publish message', { userId: user.id, err });
        return false;
    }
}