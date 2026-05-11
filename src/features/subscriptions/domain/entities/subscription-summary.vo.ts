import {
	getAnnualEstimateCents,
	getMonthlyEquivalentCents,
	isActiveSubscription,
	type Subscription,
} from './subscription.entity';

export interface SubscriptionSummary {
	activeCount: number;
	monthlyEquivalentCents: number;
	annualEstimateCents: number;
}

export const getSubscriptionSummary = (subscriptions: Subscription[]): SubscriptionSummary => {
	const activeSubscriptions = subscriptions.filter(isActiveSubscription);

	const monthlyEquivalentCents = activeSubscriptions.reduce(
		(total, subscription) => total + getMonthlyEquivalentCents(subscription),
		0,
	);

	const annualEstimateCents = activeSubscriptions.reduce(
		(total, subscription) => total + getAnnualEstimateCents(subscription),
		0,
	);

	return {
		activeCount: activeSubscriptions.length,
		monthlyEquivalentCents,
		annualEstimateCents,
	};
};
