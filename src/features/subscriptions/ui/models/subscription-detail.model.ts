import type {
	BillingPeriod,
	SubscriptionCategory,
	SubscriptionStatus,
} from '../../domain/entities/subscription.entity';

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
