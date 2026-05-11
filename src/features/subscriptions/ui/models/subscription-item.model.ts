import type {
	BillingPeriod,
	SubscriptionCategory,
} from '../../domain/entities/subscription.entity';

export interface SubscriptionItem {
	id: string;
	name: string;
	category: SubscriptionCategory;
	amountCents: number;
	currency: 'EUR';
	billingPeriod: BillingPeriod;
	nextPaymentDate: string;
}
