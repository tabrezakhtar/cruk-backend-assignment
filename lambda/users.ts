import NodeCache from 'node-cache';

export interface User {
    id: string;
    donationCount: number;
}

const store = new NodeCache({ useClones: false });

const seedUsers: User[] = [
    { id: '1', donationCount: 0 },
    { id: '2', donationCount: 1 },
    { id: '3', donationCount: 5 },
];
seedUsers.forEach((user) => store.set(user.id, user));

export function getUserById(id: string): User | undefined {
    const user = store.get<User>(id);
    return user && { ...user };
}

export function incrementDonationCount(id: string): User | undefined {
    const user = store.get<User>(id);
    if (!user) return undefined;
    user.donationCount += 1;
    store.set(id, user);
    return { ...user };
}