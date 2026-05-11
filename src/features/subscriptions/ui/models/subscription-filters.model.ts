import {
	SUBSCRIPTION_STATUSES,
	type SubscriptionStatus,
} from '@/features/subscriptions/domain/entities/subscription-status.model';

export type SubscriptionStatusFilter = 'all' | SubscriptionStatus;

export const SUBSCRIPTION_STATUS_FILTERS = [
	'all',
	...SUBSCRIPTION_STATUSES,
] as const satisfies readonly SubscriptionStatusFilter[];
export interface SubscriptionFilters {
	search: string;
	status: SubscriptionStatusFilter;
}

export const areFiltersApplied = (filters: SubscriptionFilters) =>
	filters.search.trim().length > 0 || filters.status !== 'all';
