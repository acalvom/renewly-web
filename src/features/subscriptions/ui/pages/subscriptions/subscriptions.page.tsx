import { useGetSubscriptions } from '@/features/subscriptions/application/get-subscriptions/use-get-subscriptions';
import { SubscriptionErrorState } from '@/features/subscriptions/ui/components/subscription-error-state/subscription-error-state.component';
import { SubscriptionList } from '@/features/subscriptions/ui/components/subscription-list/subscription-list.component';
import { SubscriptionListHeader } from '@/features/subscriptions/ui/components/subscription-list/subscription-list-header.component';
import { SubscriptionListSkeleton } from '@/features/subscriptions/ui/components/subscription-list/subscription-list-skeleton.component';

export const SubscriptionsPage = () => {
	const { data: subscriptions = [], isLoading, isError, refetch } = useGetSubscriptions();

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
			<SubscriptionList subscriptions={subscriptions} />
		</div>
	);
};
