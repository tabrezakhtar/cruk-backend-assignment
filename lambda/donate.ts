import type { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { sendThankYou } from './notifications';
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
        if (!id || isNaN(Number(id))) {
            return json(400, { error: 'INVALID_USER_ID', message: 'User id must be a number' });
        }

        if (!getUserById(id)) {
            return json(404, { error: 'USER_NOT_FOUND', message: 'User not found' });
        }

        const user = incrementDonationCount(id);
        if (!user) {
            return json(404, { error: 'USER_NOT_FOUND', message: 'User not found' });
        }

        if (user.donationCount >= THANK_YOU_THRESHOLD) {
            await sendThankYou(user);
        }

        return json(200, { id: user.id, donationCount: user.donationCount });
    } catch (err) {
        console.error('Unexpected error', err);
        return json(500, { error: 'INTERNAL_ERROR', message: 'Something went wrong' });
    }
};