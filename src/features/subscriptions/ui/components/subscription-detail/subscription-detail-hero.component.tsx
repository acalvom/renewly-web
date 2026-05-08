import { useTranslation } from 'react-i18next';

import type { SubscriptionDetail } from '@/features/subscriptions/ui/models/subscription-detail.model';
import { Badge } from '@/shared/ui/shadcn/badge';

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

				<Badge variant={status === 'active' ? 'default' : 'outline'}>{t(`status.${status}`)}</Badge>
			</div>

			{description && <p className="text-muted-foreground">{description}</p>}
		</section>
	);
};
