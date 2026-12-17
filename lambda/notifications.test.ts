const send = jest.fn();
jest.mock('@aws-sdk/client-sns', () => ({
    SNSClient: jest.fn(() => ({ send: (cmd: unknown) => send(cmd) })),
    PublishCommand: jest.fn((input) => ({ input })),
}));

import { sendThankYou } from './notifications';

describe('sendThankYou', () => {
    beforeEach(() => {
        send.mockReset().mockResolvedValue({});
        delete process.env.MOCK_SNS;
        process.env.THANK_YOU_TOPIC_ARN = 'arn:aws:sns:eu-west-1:123456789012:thank-you';
    });

    test('publishes a message to SNS', async () => {
        const sent = await sendThankYou({ id: '2', donationCount: 2 });
        expect(sent).toBe(true);
        expect(send).toHaveBeenCalledTimes(1);
    });

    test('returns false if SNS fails', async () => {
        send.mockRejectedValueOnce(new Error('SNS down'));
        jest.spyOn(console, 'error').mockImplementation(() => {});
        expect(await sendThankYou({ id: '2', donationCount: 2 })).toBe(false);
    });
});