import type { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { getUserById, incrementDonationCount } from './users';

const THANK_YOU_THRESHOLD = 2;

const json = (statusCode: number, body: unknown): APIGatewayProxyResult => ({
    statusCode,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
});

export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
    try {
        const id = event.pathParameters?.id?.trim();
        if (!id) {
            return json(400, { message: 'User ID is required' });
        }

        const user = incrementDonationCount(id);
        if (!user) {
            return json(404, { message: 'User not found' });
        }

        if (user.donationCount >= THANK_YOU_THRESHOLD) {
            console.log(`Thank you message should be sent to user with id: ${user.id}`);
            return json(200, { id: user.id, donationCount: user.donationCount, message: 'Thank you for your donation!' });
        }
        return json(200, { id: user.id, donationCount: user.donationCount });
    } catch (err) {
        console.error('Unexpected error', err);
        return json(500, { error: 'INTERNAL_ERROR', message: 'Something went wrong' });
    }
};