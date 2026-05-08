import { useParams } from '@tanstack/react-router';

import { useGetSubscription } from '@/features/subscriptions/application/get-subscription/use-get-subscription';
import { SubscriptionDetailActions } from '@/features/subscriptions/ui/components/subscription-detail/subscription-detail-actions.component';
import { SubscriptionDetailHeader } from '@/features/subscriptions/ui/components/subscription-detail/subscription-detail-header.component';
import { SubscriptionDetailInfo } from '@/features/subscriptions/ui/components/subscription-detail/subscription-detail-info.component';
import { SubscriptionDetailNotFoundState } from '@/features/subscriptions/ui/components/subscription-detail/subscription-detail-not-found-state.component';
import { SubscriptionDetailSkeleton } from '@/features/subscriptions/ui/components/subscription-detail/subscription-detail-skeleton.component';
import { SubscriptionErrorState } from '@/features/subscriptions/ui/components/subscription-error-state/subscription-error-state.component';

export const SubscriptionDetailPage = () => {
	const { subscriptionId } = useParams({ strict: false });
	const { data: subscription, isLoading, isError, refetch } = useGetSubscription(subscriptionId!);

	if (isLoading) {
		return (
			<div className="space-y-5">
				<SubscriptionDetailHeader />
				<SubscriptionDetailSkeleton />
			</div>
		);
	}

	if (isError) {
		return (
			<div className="space-y-5">
				<SubscriptionDetailHeader />
				<SubscriptionErrorState onRetry={() => void refetch()} />
			</div>
		);
	}

	if (!subscription) {
		return (
			<div className="space-y-4">
				<SubscriptionDetailHeader />
				<SubscriptionDetailNotFoundState />
			</div>
		);
	}

	return (
		<div className="space-y-6">
			<SubscriptionDetailHeader />
			<SubscriptionDetailInfo subscription={subscription} />
			<SubscriptionDetailActions />
		</div>
	);
};
