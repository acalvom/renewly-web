import type { SubscriptionStatus } from '../../domain/entities/subscription.entity';

export type SubscriptionStatusFilter = 'all' | SubscriptionStatus;

export interface SubscriptionFilters {
	search: string;
	status: SubscriptionStatusFilter;
}

export const SUBSCRIPTION_STATUS_FILTERS = [
	'all',
	'active',
	'paused',
	'cancelled',
] as const satisfies readonly SubscriptionStatusFilter[];

export const areFiltersApplied = (filters: SubscriptionFilters) =>
	filters.search.trim().length > 0 || filters.status !== 'all';
