import { useTranslation } from 'react-i18next';

import { getAnnualEstimateCents } from '@/features/subscriptions/domain/entities/subscription.entity';
import type { SubscriptionDetail } from '@/features/subscriptions/ui/models/subscription-detail.model';
import { formatMoney } from '@/shared/lib/money';
import { Badge } from '@/shared/ui/shadcn/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/shadcn/card';

interface SubscriptionDetailInfoProps {
	subscription: SubscriptionDetail;
}

export const SubscriptionDetailInfo = ({ subscription }: SubscriptionDetailInfoProps) => {
	const { t, i18n } = useTranslation('subscriptions');
	const {
		category,
		name,
		description,
		status,
		amountCents,
		currency,
		billingPeriod,
		nextPaymentDate,
		notes,
	} = subscription;

	return (
		<div className="space-y-6">
			<section className="space-y-3">
				<div className="flex items-start justify-between gap-4">
					<div>
						<p className="text-muted-foreground text-sm">{t(`categories.${category}`)}</p>
						<h1 className="font-semibold text-3xl tracking-tight">{name}</h1>
					</div>

					<Badge variant={status === 'active' ? 'default' : 'outline'}>
						{t(`status.${status}`)}
					</Badge>
				</div>

				{description ? <p className="text-muted-foreground">{description}</p> : null}
			</section>

			<Card className="rounded-3xl shadow-none">
				<CardHeader>
					<CardTitle>{t('detail.payment')}</CardTitle>
				</CardHeader>

				<CardContent className="space-y-4">
					<div className="flex items-center justify-between">
						<span className="text-muted-foreground">{t('form.amount')}</span>
						<span className="font-medium">{formatMoney(amountCents, currency, i18n.language)}</span>
					</div>

					<div className="flex items-center justify-between">
						<span className="text-muted-foreground">{t('form.billingPeriod')}</span>
						<span className="font-medium">{t(`billingPeriods.${billingPeriod}`)}</span>
					</div>

					<div className="flex items-center justify-between">
						<span className="text-muted-foreground">{t('detail.annualEstimate')}</span>
						<span className="font-medium">
							{formatMoney(getAnnualEstimateCents(subscription), currency, i18n.language)}
						</span>
					</div>

					<div className="flex items-center justify-between">
						<span className="text-muted-foreground">{t('detail.nextPayment')}</span>
						<span className="font-medium">{nextPaymentDate}</span>
					</div>
				</CardContent>
			</Card>

			{notes ? (
				<Card className="rounded-3xl shadow-none">
					<CardHeader>
						<CardTitle>{t('form.notes')}</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-muted-foreground">{notes}</p>
					</CardContent>
				</Card>
			) : null}
		</div>
	);
};
