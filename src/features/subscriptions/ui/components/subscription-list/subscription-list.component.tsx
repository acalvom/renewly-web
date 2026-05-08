import { SubscriptionCard } from '@/features/subscriptions/ui/components/subscription-card/subscription-card.component';
import { SubscriptionEmptyState } from '@/features/subscriptions/ui/components/subscription-empty-state/subscription-empty-state.component';
import type { SubscriptionItem } from '@/features/subscriptions/ui/models/subscription-item.model';

interface SubscriptionListProps {
	subscriptions: SubscriptionItem[];
}

export const SubscriptionList = ({ subscriptions }: SubscriptionListProps) => {
	if (subscriptions.length === 0) return <SubscriptionEmptyState />;

	return (
		<section className="space-y-3">
			{subscriptions.map((subscription) => (
				<SubscriptionCard key={subscription.id} subscription={subscription} />
			))}
		</section>
	);
};
