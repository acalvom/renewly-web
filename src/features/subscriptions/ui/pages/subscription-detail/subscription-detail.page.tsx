import { Link, useParams } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useGetSubscription } from '@/features/subscriptions/application/get-subscription/use-get-subscription';
import { getAnnualEstimateCents } from '@/features/subscriptions/domain/entities/subscription.entity';
import { formatMoney } from '@/shared/lib/money';
import { Badge } from '@/shared/ui/shadcn/badge';
import { Button } from '@/shared/ui/shadcn/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/shadcn/card';

export const SubscriptionDetailPage = () => {
	const { t, i18n } = useTranslation(['common', 'subscriptions']);
	const { subscriptionId } = useParams({ strict: false });
	const { data: subscription, isLoading, isError } = useGetSubscription(subscriptionId!);

	// TODO: handle loading and error states more gracefully, maybe with a skeleton or dedicated error component
	if (isLoading) {
		return <p className="text-muted-foreground">Loading subscription...</p>;
	}

	if (isError) {
		return <p className="text-destructive">Something went wrong loading this subscription.</p>;
	}

	if (!subscription) {
		return (
			<div className="space-y-4">
				<Button asChild variant="ghost" className="-ml-3">
					<Link to="/subscriptions">
						<ArrowLeft className="size-4" />
						{t('common:actions.back', { defaultValue: 'Back' })}
					</Link>
				</Button>

				<Card className="rounded-3xl shadow-none">
					<CardContent className="p-5">
						<p className="font-medium">Subscription not found</p>
						<p className="mt-1 text-muted-foreground text-sm">
							This subscription does not exist or is no longer available.
						</p>
					</CardContent>
				</Card>
			</div>
		);
	}

	return (
		<div className="space-y-6">
			<Button asChild variant="ghost" className="-ml-3">
				<Link to="/subscriptions">
					<ArrowLeft className="size-4" />
					{t('common:actions.back', { defaultValue: 'Back' })}
				</Link>
			</Button>

			<section className="space-y-3">
				<div className="flex items-start justify-between gap-4">
					<div>
						<p className="text-muted-foreground text-sm">{subscription.category}</p>
						<h1 className="font-semibold text-3xl tracking-tight">{subscription.name}</h1>
					</div>

					<Badge variant={subscription.status === 'active' ? 'default' : 'outline'}>
						{subscription.status}
					</Badge>
				</div>

				{subscription.description ? (
					<p className="text-muted-foreground">{subscription.description}</p>
				) : null}
			</section>

			<Card className="rounded-3xl shadow-none">
				<CardHeader>
					<CardTitle>{t('subscriptions:detail.payment', { defaultValue: 'Payment' })}</CardTitle>
				</CardHeader>

				<CardContent className="space-y-4">
					<div className="flex items-center justify-between">
						<span className="text-muted-foreground">
							{t('subscriptions:form.amount', { defaultValue: 'Amount' })}
						</span>
						<span className="font-medium">
							{formatMoney(subscription.amountCents, subscription.currency, i18n.language)}
						</span>
					</div>

					<div className="flex items-center justify-between">
						<span className="text-muted-foreground">
							{t('subscriptions:form.billingPeriod', { defaultValue: 'Billing period' })}
						</span>
						<span className="font-medium">{subscription.billingPeriod}</span>
					</div>

					<div className="flex items-center justify-between">
						<span className="text-muted-foreground">
							{t('subscriptions:detail.annualEstimate', { defaultValue: 'Annual estimate' })}
						</span>
						<span className="font-medium">
							{formatMoney(
								getAnnualEstimateCents(subscription),
								subscription.currency,
								i18n.language,
							)}
						</span>
					</div>

					<div className="flex items-center justify-between">
						<span className="text-muted-foreground">
							{t('subscriptions:detail.nextPayment', { defaultValue: 'Next payment' })}
						</span>
						<span className="font-medium">{subscription.nextPaymentDate}</span>
					</div>
				</CardContent>
			</Card>

			{subscription.notes ? (
				<Card className="rounded-3xl shadow-none">
					<CardHeader>
						<CardTitle>{t('subscriptions:form.notes', { defaultValue: 'Notes' })}</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-muted-foreground">{subscription.notes}</p>
					</CardContent>
				</Card>
			) : null}

			<div className="grid grid-cols-2 gap-3">
				<Button variant="outline">{t('common:actions.edit')}</Button>
				<Button variant="destructive">{t('common:actions.delete')}</Button>
			</div>
		</div>
	);
};
