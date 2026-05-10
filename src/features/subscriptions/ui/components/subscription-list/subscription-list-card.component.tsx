import { Link } from '@tanstack/react-router';
import { ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getSubscriptionCategoryIcon } from '@/features/subscriptions/ui/lib/subscription-category-icons';
import type { SubscriptionItem } from '@/features/subscriptions/ui/models/subscription-item.model';
import { formatDate } from '@/shared/lib/date';
import { formatMoney } from '@/shared/lib/money';
import { Card, CardContent } from '@/shared/ui/shadcn/card';

interface SubscriptionListCardProps {
	subscription: SubscriptionItem;
}

export const SubscriptionListCard = ({ subscription }: SubscriptionListCardProps) => {
	const { t, i18n } = useTranslation('subscriptions');
	const { id, name, category, billingPeriod, amountCents, currency, nextPaymentDate } =
		subscription;

	const CategoryIcon = getSubscriptionCategoryIcon(category);

	return (
		<Link to="/subscriptions/$subscriptionId" params={{ subscriptionId: id }} className="block">
			<Card className="rounded-3xl shadow-none transition-colors hover:bg-muted/50 p-0">
				<CardContent className="flex items-center gap-4 p-4">
					<div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-muted">
						<CategoryIcon className="size-5" />
					</div>

					<div className="min-w-0 flex-1">
						<div className="flex items-start justify-between gap-3">
							<div className="min-w-0">
								<p className="truncate font-medium">{name}</p>
								<p className="truncate text-muted-foreground text-sm">
									{t(`categories.${category}`)}
								</p>
							</div>

							<div className="shrink-0 text-right">
								<p className="font-medium">{formatMoney(amountCents, currency, i18n.language)}</p>
								<p className="text-muted-foreground text-xs">
									{t(`billingPeriods.${billingPeriod}`)}
								</p>
							</div>
						</div>

						<p className="mt-2 truncate text-muted-foreground text-xs">
							{t('detail.nextPayment')}: {formatDate(nextPaymentDate, i18n.language)}
						</p>
					</div>

					<ChevronRight className="size-4 shrink-0 text-muted-foreground" />
				</CardContent>
			</Card>
		</Link>
	);
};
