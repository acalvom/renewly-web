export type SubscriptionStatus = 'active' | 'paused' | 'cancelled';

export type BillingPeriod = 'monthly' | 'semiannual' | 'yearly';

export type SubscriptionCategory =
	| 'musicAndPodcasts'
	| 'videoAndFilms'
	| 'gaming'
	| 'foodDelivery'
	| 'shopping'
	| 'software'
	| 'cloud'
	| 'newsAndMagazines'
	| 'education'
	| 'healthAndFitness'
	| 'other';

export interface Subscription {
	id: string;
	userId: string;
	name: string;
	description?: string | null;
	category: SubscriptionCategory;
	amountCents: number;
	currency: 'EUR';
	billingPeriod: BillingPeriod;
	nextPaymentDate: string;
	status: SubscriptionStatus;
	notes?: string | null;
	createdAt: string;
	updatedAt: string;
}

export interface CreateSubscription
	extends Omit<Subscription, 'id' | 'userId' | 'createdAt' | 'updatedAt'> {}

export const getMonthlyEquivalentCents = (subscription: Subscription): number => {
	if (subscription.billingPeriod === 'monthly') {
		return subscription.amountCents;
	}

	if (subscription.billingPeriod === 'semiannual') {
		return subscription.amountCents / 6;
	}

	return subscription.amountCents / 12;
};

export const getAnnualEstimateCents = (subscription: Subscription): number => {
	if (subscription.billingPeriod === 'monthly') {
		return subscription.amountCents * 12;
	}

	if (subscription.billingPeriod === 'semiannual') {
		return subscription.amountCents * 2;
	}

	return subscription.amountCents;
};

export const isActiveSubscription = (subscription: Subscription): boolean => {
	return subscription.status === 'active';
};
