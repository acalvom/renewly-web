import { SubscriptionDetailHero } from '@/features/subscriptions/ui/components/subscription-detail/subscription-detail-hero.component';
import { SubscriptionNotes } from '@/features/subscriptions/ui/components/subscription-detail/subscription-detail-notes.component';
import { SubscriptionPaymentInfo } from '@/features/subscriptions/ui/components/subscription-detail/subscription-detail-payment-info.component';
import type { SubscriptionDetail } from '@/features/subscriptions/ui/models/subscription-detail.model';

interface SubscriptionDetailInfoProps {
	subscription: SubscriptionDetail;
}

export const SubscriptionDetailInfo = ({ subscription }: SubscriptionDetailInfoProps) => {
	return (
		<div className="space-y-6">
			<SubscriptionDetailHero subscription={subscription} />
			<SubscriptionPaymentInfo subscription={subscription} />
			<SubscriptionNotes notes={subscription.notes} />
		</div>
	);
};
