import type { CreateSubscription } from '../entities/subscription.entity';

export const createEmptySubscription = (): CreateSubscription => {
	return {
		name: '',
		description: null,
		category: 'other',
		amountCents: 0,
		currency: 'EUR',
		billingPeriod: 'monthly',
		nextPaymentDate: '',
		status: 'active',
		notes: null,
	};
};
