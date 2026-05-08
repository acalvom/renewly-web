import { MOCK_SUBSCRIPTIONS } from '@/features/subscriptions/infrastructure/mocks/subscriptions.mock';
import { delay, hasMockFlag } from '@/shared/lib/mocks';
import type { Subscription } from '../../domain/entities/subscription.entity';
import type { SubscriptionRepository } from '../../domain/repositories/subscription.repository.interface';

export const subscriptionMockRepository: SubscriptionRepository = {
	async getAll(): Promise<Subscription[]> {
		await delay(300);

		if (hasMockFlag('mockEmptySubscriptions')) {
			return [];
		}

		if (hasMockFlag('mockError')) {
			throw new Error('Mock subscription list error');
		}

		return MOCK_SUBSCRIPTIONS;
	},

	async getById(id: string): Promise<Subscription | null> {
		await delay(300);

		if (hasMockFlag('mockError')) {
			throw new Error('Mock subscription detail error');
		}

		return MOCK_SUBSCRIPTIONS.find((subscription) => subscription.id === id) ?? null;
	},
};
