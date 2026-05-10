import { useGetSubscriptions } from '@/features/subscriptions/application/get-subscriptions/use-get-subscriptions';
import { SubscriptionErrorState } from '@/features/subscriptions/ui/components/subscription-error-state/subscription-error-state.component';
import { SubscriptionList } from '@/features/subscriptions/ui/components/subscription-list/subscription-list.component';
import { SubscriptionListFilters } from '@/features/subscriptions/ui/components/subscription-list/subscription-list-filters.component';
import { SubscriptionListHeader } from '@/features/subscriptions/ui/components/subscription-list/subscription-list-header.component';
import { SubscriptionListSkeleton } from '@/features/subscriptions/ui/components/subscription-list/subscription-list-skeleton.component';
import { useFilterSubscriptions } from '@/features/subscriptions/ui/hooks/use-filter-subscriptions.hook';

export const SubscriptionsPage = () => {
	const { data: subscriptions = [], isLoading, isError, refetch } = useGetSubscriptions();
	const { filters, filteredSubscriptions, setSearch, setStatus } =
		useFilterSubscriptions(subscriptions);

	if (isLoading) {
		return (
			<div className="space-y-5">
				<SubscriptionListHeader />
				<SubscriptionListSkeleton />
			</div>
		);
	}

	if (isError) {
		return (
			<div className="space-y-5">
				<SubscriptionListHeader />
				<SubscriptionErrorState onRetry={() => void refetch()} />
			</div>
		);
	}

	return (
		<div className="space-y-5">
			<SubscriptionListHeader />
			<SubscriptionListFilters
				search={filters.search}
				status={filters.status}
				onSearchChange={setSearch}
				onStatusChange={setStatus}
			/>
			<SubscriptionList subscriptions={filteredSubscriptions} />
		</div>
	);
};
