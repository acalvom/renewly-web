import type { BillingPeriod } from '@/features/subscriptions/domain/entities/billing-period.model';
import type { SubscriptionCategory } from '@/features/subscriptions/domain/entities/subscription-category.model';
import type { SubscriptionStatus } from '@/features/subscriptions/domain/entities/subscription-status.model';

export interface SubscriptionDetail {
	id: string;
	name: string;
	description?: string | null;
	category: SubscriptionCategory;
	amountCents: number;
	currency: 'EUR';
	billingPeriod: BillingPeriod;
	nextPaymentDate: string;
	status: SubscriptionStatus;
	notes?: string | null;
}
