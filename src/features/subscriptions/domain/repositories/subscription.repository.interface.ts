import type { Subscription } from '../entities/subscription.entity';

export interface SubscriptionRepository {
	getAll(): Promise<Subscription[]>;
	getById(id: string): Promise<Subscription | null>;
}
