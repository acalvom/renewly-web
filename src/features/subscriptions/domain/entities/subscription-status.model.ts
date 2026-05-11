export const SUBSCRIPTION_STATUSES = ['active', 'paused', 'cancelled'] as const;

export type SubscriptionStatus = 'active' | 'paused' | 'cancelled';

export const isActiveStatus = (status: SubscriptionStatus): boolean => {
	return status === 'active';
};
