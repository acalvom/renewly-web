import { useParams } from '@tanstack/react-router';

import { useGetSubscription } from '@/features/subscriptions/application/get-subscription/use-get-subscription';
import { SubscriptionDetailActions } from '@/features/subscriptions/ui/components/subscription-detail-actions/subscription-detail-actions.component';
import { SubscriptionDetailInfo } from '@/features/subscriptions/ui/components/subscription-detail-info/subscription-detail-info.component';
import { SubscriptionDetailPageHeader } from '@/features/subscriptions/ui/components/subscription-detail-page-header/subscription-detail-page-header.component';
import { SubscriptionDetailSkeleton } from '@/features/subscriptions/ui/components/subscription-detail-skeleton/subscription-detail-skeleton.component';
import { SubscriptionErrorState } from '@/features/subscriptions/ui/components/subscription-error-state/subscription-error-state.component';
import { SubscriptionNotFoundState } from '@/features/subscriptions/ui/components/subscription-not-found-state/subscription-not-found-state.component';

export const SubscriptionDetailPage = () => {
	const { subscriptionId } = useParams({ strict: false });
	const { data: subscription, isLoading, isError, refetch } = useGetSubscription(subscriptionId!);

	if (isLoading) {
		return (
			<div className="space-y-5">
				<SubscriptionDetailPageHeader />
				<SubscriptionDetailSkeleton />
			</div>
		);
	}

	if (isError) {
		return (
			<div className="space-y-5">
				<SubscriptionDetailPageHeader />
				<SubscriptionErrorState onRetry={() => void refetch()} />
			</div>
		);
	}

	if (!subscription) {
		return (
			<div className="space-y-4">
				<SubscriptionDetailPageHeader />
				<SubscriptionNotFoundState />
			</div>
		);
	}

	return (
		<div className="space-y-6">
			<SubscriptionDetailPageHeader />
			<SubscriptionDetailInfo subscription={subscription} />
			<SubscriptionDetailActions />
		</div>
	);
};
