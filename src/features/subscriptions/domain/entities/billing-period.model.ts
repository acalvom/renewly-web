export const BILLING_PERIODS = ['monthly', 'semiannual', 'yearly'] as const;

export type BillingPeriod = 'monthly' | 'semiannual' | 'yearly';

export const BILLING_PERIOD_MONTHS: Record<BillingPeriod, number> = {
	monthly: 1,
	semiannual: 6,
	yearly: 12,
};

export const getBillingPeriodMonths = (billingPeriod: BillingPeriod) => {
	return BILLING_PERIOD_MONTHS[billingPeriod];
};
