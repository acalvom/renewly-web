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

export interface SubscriptionBillingInfo {
	amountCents: number;
	billingPeriod: BillingPeriod;
}

export const getMonthlyEquivalentCents = ({
	amountCents,
	billingPeriod,
}: SubscriptionBillingInfo): number => {
	if (billingPeriod === 'monthly') return amountCents;
	if (billingPeriod === 'semiannual') return amountCents / 6;

	return amountCents / 12;
};

export const getAnnualEstimateCents = ({
	amountCents,
	billingPeriod,
}: SubscriptionBillingInfo): number => {
	if (billingPeriod === 'monthly') return amountCents * 12;
	if (billingPeriod === 'semiannual') return amountCents * 2;

	return amountCents;
};

export const isActiveSubscription = (subscription: Subscription): boolean => {
	return subscription.status === 'active';
};
