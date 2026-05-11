import { MOCK_SUBSCRIPTIONS } from '@/features/subscriptions/infrastructure/mocks/subscriptions.mock';
import { delay, hasMockFlag } from '@/shared/lib/mocks';
import type { CreateSubscription, Subscription } from '../../domain/entities/subscription.entity';
import type { SubscriptionRepository } from '../../domain/repositories/subscription.repository.interface';

let subscriptions = [...MOCK_SUBSCRIPTIONS];

const createMockId = () => {
	return crypto.randomUUID();
};

export const subscriptionMockRepository: SubscriptionRepository = {
	async getAll(): Promise<Subscription[]> {
		await delay(300);

		if (hasMockFlag('mockEmptySubscriptions')) {
			return [];
		}

		if (hasMockFlag('mockError')) {
			throw new Error('Mock subscription list error');
		}

		return subscriptions;
	},

	async getById(id: string): Promise<Subscription | null> {
		await delay(300);

		if (hasMockFlag('mockError')) {
			throw new Error('Mock subscription detail error');
		}

		return subscriptions.find((subscription) => subscription.id === id) ?? null;
	},

	async add(subscription: CreateSubscription): Promise<Subscription> {
		await delay(300);

		if (hasMockFlag('mockError')) {
			throw new Error('Mock add subscription error');
		}

		const now = new Date().toISOString();

		const createdSubscription: Subscription = {
			...subscription,
			id: createMockId(),
			userId: 'mock-user',
			createdAt: now,
			updatedAt: now,
		};

		subscriptions = [createdSubscription, ...subscriptions];

		return createdSubscription;
	},
};
