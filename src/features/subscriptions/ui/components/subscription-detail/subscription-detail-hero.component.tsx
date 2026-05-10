import { useTranslation } from 'react-i18next';
import { SubscriptionStatusBadge } from '@/features/subscriptions/ui/components/subscription-status-badge/subscription-status-badge.component';
import type { SubscriptionDetail } from '@/features/subscriptions/ui/models/subscription-detail.model';

interface SubscriptionDetailHeroProps {
	subscription: SubscriptionDetail;
}

export const SubscriptionDetailHero = ({ subscription }: SubscriptionDetailHeroProps) => {
	const { t } = useTranslation('subscriptions');

	const { name, category, description, status } = subscription;

	return (
		<section className="space-y-3">
			<div className="flex items-start justify-between gap-4">
				<div className="space-y-2">
					<p className="text-muted-foreground text-sm">{t(`categories.${category}`)}</p>
					<h1 className="font-semibold text-3xl tracking-tight">{name}</h1>
				</div>
				<SubscriptionStatusBadge status={status} />
			</div>

			{description && <p className="text-muted-foreground">{description}</p>}
		</section>
	);
};
