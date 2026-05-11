import type { CreateSubscription } from '../../domain/entities/subscription.entity';
import type { SubscriptionFormModel } from '../models/subscription-form.model';

const emptyStringToNull = (value?: string): string | null => {
	const trimmedValue = value?.trim();

	return trimmedValue ? trimmedValue : null;
};

export const toCreateSubscription = (form: SubscriptionFormModel): CreateSubscription => {
	return {
		name: form.name.trim(),
		description: emptyStringToNull(form.description),
		category: form.category,
		amountCents: Math.round(form.amount * 100),
		currency: 'EUR',
		billingPeriod: form.billingPeriod,
		nextPaymentDate: form.nextPaymentDate,
		status: form.status,
		notes: emptyStringToNull(form.notes),
	};
};
