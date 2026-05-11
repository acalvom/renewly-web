import { z } from '@/shared/i18n';

import { BILLING_PERIODS } from '../../domain/entities/billing-period.model';
import { SUBSCRIPTION_CATEGORIES } from '../../domain/entities/subscription-category.model';
import { SUBSCRIPTION_STATUSES } from '../../domain/entities/subscription-status.model';

export const SubscriptionFormSchema = z.object({
	name: z.string().trim().min(1),
	description: z.string().trim().optional(),
	category: z.enum(SUBSCRIPTION_CATEGORIES),
	amount: z.coerce.number().positive(),
	billingPeriod: z.enum(BILLING_PERIODS),
	nextPaymentDate: z.string().trim().min(1),
	status: z.enum(SUBSCRIPTION_STATUSES),
	notes: z.string().trim().optional(),
});

export type SubscriptionFormModel = z.infer<typeof SubscriptionFormSchema>;

export const DEFAULT_SUBSCRIPTION_FORM_VALUES: SubscriptionFormModel = {
	name: '',
	description: '',
	category: 'other',
	amount: 0,
	billingPeriod: 'monthly',
	nextPaymentDate: '',
	status: 'active',
	notes: '',
};
