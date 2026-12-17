import { getUserById, incrementDonationCount } from './users';

describe('users', () => {
    test('gets a user by id', () => {
        expect(getUserById('3')).toEqual({ id: '3', donationCount: 5 });
    });

    test('increments donation count', () => {
        expect(incrementDonationCount('2')?.donationCount).toBe(2);
    });

    test('returns undefined for unknown user', () => {
        expect(getUserById('999')).toBeUndefined();
    });
});