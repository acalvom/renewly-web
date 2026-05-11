import { useTranslation } from 'react-i18next';

import { getAnnualEstimateCents } from '@/features/subscriptions/domain/entities/subscription.entity';
import type { SubscriptionDetail } from '@/features/subscriptions/ui/models/subscription-detail.model';
import { formatDate } from '@/shared/lib/date';
import { formatMoney } from '@/shared/lib/money';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/shadcn/card';

interface SubscriptionPaymentInfoProps {
	subscription: SubscriptionDetail;
}

export const SubscriptionPaymentInfo = ({ subscription }: SubscriptionPaymentInfoProps) => {
	const { t, i18n } = useTranslation('subscriptions');

	const { amountCents, currency, billingPeriod, nextPaymentDate } = subscription;

	return (
		<Card className="rounded-3xl shadow-none">
			<CardHeader>
				<CardTitle>{t('detail.payment')}</CardTitle>
			</CardHeader>

			<CardContent className="space-y-4">
				<div className="flex items-center justify-between gap-4">
					<span className="text-muted-foreground">{t('form.amount')}</span>
					<span className="font-medium">{formatMoney(amountCents, currency, i18n.language)}</span>
				</div>

				<div className="flex items-center justify-between gap-4">
					<span className="text-muted-foreground">{t('form.billingPeriod')}</span>
					<span className="font-medium">{t(`billingPeriods.${billingPeriod}`)}</span>
				</div>

				<div className="flex items-center justify-between gap-4">
					<span className="text-muted-foreground">{t('detail.annualEstimate')}</span>
					<span className="font-medium">
						{formatMoney(getAnnualEstimateCents(subscription), currency, i18n.language)}
					</span>
				</div>

				<div className="flex items-center justify-between gap-4">
					<span className="text-muted-foreground">{t('detail.nextPayment')}</span>
					<span className="font-medium">{formatDate(nextPaymentDate, i18n.language)}</span>
				</div>
			</CardContent>
		</Card>
	);
};
