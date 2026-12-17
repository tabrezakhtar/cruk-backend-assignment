import type { APIGatewayProxyEvent } from 'aws-lambda';

const sendThankYou = jest.fn();
jest.mock('./notifications', () => ({
    sendThankYou: (user: unknown) => sendThankYou(user),
}));

import { handler } from './donate';

const donate = (id: string) =>
    handler({ pathParameters: { id } } as unknown as APIGatewayProxyEvent);

describe('donate handler', () => {
    beforeEach(() => sendThankYou.mockReset());

    test('returns id and donation count', async () => {
        const res = await donate('1');
        expect(res.statusCode).toBe(200);
        expect(JSON.parse(res.body)).toEqual({ id: '1', donationCount: 1 });
        expect(sendThankYou).not.toHaveBeenCalled();
    });

    test('sends thank you at 2 or more donations', async () => {
        await donate('2');
        expect(sendThankYou).toHaveBeenCalledTimes(1);
    });

    test('rejects invalid and unknown users', async () => {
        expect((await donate('abc')).statusCode).toBe(400);
        expect((await donate('999')).statusCode).toBe(404);
    });
});