import {
	type BillingPeriod,
	getBillingPeriodMonths,
} from '@/features/subscriptions/domain/entities/billing-period.model';
import type { SubscriptionCategory } from '@/features/subscriptions/domain/entities/subscription-category.model';
import {
	isActiveStatus,
	type SubscriptionStatus,
} from '@/features/subscriptions/domain/entities/subscription-status.model';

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

export type CreateSubscription = Omit<Subscription, 'id' | 'userId' | 'createdAt' | 'updatedAt'>;

export interface SubscriptionBillingInfo {
	amountCents: number;
	billingPeriod: BillingPeriod;
}

export const getMonthlyEquivalentCents = ({
	amountCents,
	billingPeriod,
}: SubscriptionBillingInfo) => {
	return amountCents / getBillingPeriodMonths(billingPeriod);
};

export const getAnnualEstimateCents = ({ amountCents, billingPeriod }: SubscriptionBillingInfo) => {
	return getMonthlyEquivalentCents({ amountCents, billingPeriod }) * 12;
};

export const isActiveSubscription = (subscription: Pick<Subscription, 'status'>) => {
	return isActiveStatus(subscription.status);
};
