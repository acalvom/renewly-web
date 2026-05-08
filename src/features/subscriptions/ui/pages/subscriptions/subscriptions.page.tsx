import { useGetSubscriptions } from '@/features/subscriptions/application/get-subscriptions/use-get-subscriptions';
import { SubscriptionErrorState } from '@/features/subscriptions/ui/components/subscription-error-state/subscription-error-state.component';
import { SubscriptionList } from '@/features/subscriptions/ui/components/subscription-list/subscription-list.component';
import { SubscriptionListSkeleton } from '@/features/subscriptions/ui/components/subscription-list-skeleton/subscription-list-skeleton.component';
import { SubscriptionPageHeader } from '@/features/subscriptions/ui/components/subscription-page-header/subscription-page-header.component';

export const SubscriptionsPage = () => {
	const { data: subscriptions = [], isLoading, isError, refetch } = useGetSubscriptions();

	if (isLoading) {
		return (
			<div className="space-y-5">
				<SubscriptionPageHeader />
				<SubscriptionListSkeleton />
			</div>
		);
	}

	if (isError) {
		return (
			<div className="space-y-5">
				<SubscriptionPageHeader />
				<SubscriptionErrorState onRetry={() => void refetch()} />
			</div>
		);
	}

	return (
		<div className="space-y-5">
			<SubscriptionPageHeader />
			<SubscriptionList subscriptions={subscriptions} />
		</div>
	);
};
