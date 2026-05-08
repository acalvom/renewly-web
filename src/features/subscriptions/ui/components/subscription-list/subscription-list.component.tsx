import { SubscriptionListCard } from '@/features/subscriptions/ui/components/subscription-list/subscription-list-card.component';
import { SubscriptionListEmptyState } from '@/features/subscriptions/ui/components/subscription-list/subscription-list-empty-state.component';
import type { SubscriptionItem } from '@/features/subscriptions/ui/models/subscription-item.model';

interface SubscriptionListProps {
	subscriptions: SubscriptionItem[];
}

export const SubscriptionList = ({ subscriptions }: SubscriptionListProps) => {
	if (subscriptions.length === 0) return <SubscriptionListEmptyState />;

	return (
		<section className="space-y-3">
			{subscriptions.map((subscription) => (
				<SubscriptionListCard key={subscription.id} subscription={subscription} />
			))}
		</section>
	);
};
