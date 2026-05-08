import { Link } from '@tanstack/react-router';
import { CalendarDays, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getSubscriptionCategoryIcon } from '@/features/subscriptions/ui/lib/subscription-category-icons';
import type { SubscriptionItem } from '@/features/subscriptions/ui/models/subscription-item.model';
import { formatMoney } from '@/shared/lib/money';
import { Card, CardContent } from '@/shared/ui/shadcn/card';

interface SubscriptionCardProps {
	subscription: SubscriptionItem;
}

export const SubscriptionCard = ({ subscription }: SubscriptionCardProps) => {
	const { t, i18n } = useTranslation('subscriptions');
	const { id, name, category, billingPeriod, amountCents, currency } = subscription;

	const CategoryIcon = getSubscriptionCategoryIcon(category);

	return (
		<Link to="/subscriptions/$subscriptionId" params={{ subscriptionId: id }} className="block">
			<Card className="rounded-3xl shadow-none transition-colors hover:bg-muted/50 p-0">
				<CardContent className="flex items-center gap-4 p-4">
					<div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-muted">
						<CategoryIcon className="size-5" />
					</div>

					<div className="min-w-0 flex-1">
						<p className="truncate font-medium">{name}</p>
						<p className="truncate text-muted-foreground text-sm">{t(`categories.${category}`)}</p>
					</div>

					<div className="flex shrink-0 items-center gap-2">
						<div className="text-right">
							<p className="font-medium">{formatMoney(amountCents, currency, i18n.language)}</p>
							<p className="text-muted-foreground text-xs">
								{t(`billingPeriods.${billingPeriod}`)}
							</p>
						</div>

						<ChevronRight className="size-4 text-muted-foreground" />
					</div>
				</CardContent>
			</Card>
		</Link>
	);
};
