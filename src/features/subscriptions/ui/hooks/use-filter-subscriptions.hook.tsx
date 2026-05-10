import { useState } from 'react';

import type { Subscription } from '../../domain/entities/subscription.entity';
import type {
	SubscriptionFilters,
	SubscriptionStatusFilter,
} from '../models/subscription-filters.model';

const DEFAULT_FILTERS: SubscriptionFilters = {
	search: '',
	status: 'all',
};

export const useFilterSubscriptions = (subscriptions: Subscription[]) => {
	const [filters, setFilters] = useState<SubscriptionFilters>(DEFAULT_FILTERS);

	const normalizedSearch = filters.search.trim().toLowerCase();

	const filteredSubscriptions = subscriptions.filter((subscription) => {
		const matchesSearch =
			normalizedSearch.length === 0 ||
			subscription.name.toLowerCase().includes(normalizedSearch) ||
			subscription.category.toLowerCase().includes(normalizedSearch);

		const matchesStatus = filters.status === 'all' || subscription.status === filters.status;

		return matchesSearch && matchesStatus;
	});

	const setSearch = (search: string) => {
		setFilters((currentFilters) => ({
			...currentFilters,
			search,
		}));
	};

	const setStatus = (status: SubscriptionStatusFilter) => {
		setFilters((currentFilters) => ({
			...currentFilters,
			status,
		}));
	};

	const resetFilters = () => {
		setFilters(DEFAULT_FILTERS);
	};

	return {
		filters,
		filteredSubscriptions,
		setSearch,
		setStatus,
		resetFilters,
	};
};
