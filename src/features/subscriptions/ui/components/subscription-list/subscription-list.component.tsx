import { SubscriptionListCard } from '@/features/subscriptions/ui/components/subscription-list/subscription-list-card.component';
import { SubscriptionListEmptyState } from '@/features/subscriptions/ui/components/subscription-list/subscription-list-empty-state.component';
import { SubscriptionListNoResultsState } from '@/features/subscriptions/ui/components/subscription-list/subscription-list-no-results-state.component';
import type { SubscriptionItem } from '@/features/subscriptions/ui/models/subscription-item.model';

interface SubscriptionListProps {
	subscriptions: SubscriptionItem[];
	hasFiltersApplied?: boolean;
	onResetFilters?: () => void;
}

export const SubscriptionList = ({
	subscriptions,
	hasFiltersApplied,
	onResetFilters,
}: SubscriptionListProps) => {
	const hasSubscriptions = subscriptions.length > 0;

	if (!hasSubscriptions && hasFiltersApplied)
		return <SubscriptionListNoResultsState onResetFilters={onResetFilters} />;

	if (!hasSubscriptions) return <SubscriptionListEmptyState />;

	return (
		<section className="space-y-3">
			{subscriptions.map((subscription) => (
				<SubscriptionListCard key={subscription.id} subscription={subscription} />
			))}
		</section>
	);
};
