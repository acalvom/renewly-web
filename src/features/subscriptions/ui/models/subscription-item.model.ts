import type { BillingPeriod } from '@/features/subscriptions/domain/entities/billing-period.model';
import type { SubscriptionCategory } from '@/features/subscriptions/domain/entities/subscription-category.model';

export interface SubscriptionItem {
	id: string;
	name: string;
	category: SubscriptionCategory;
	amountCents: number;
	currency: 'EUR';
	billingPeriod: BillingPeriod;
	nextPaymentDate: string;
}
