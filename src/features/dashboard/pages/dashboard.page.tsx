import { useTranslation } from 'react-i18next';
import { useGetSubscriptions } from '@/features/subscriptions/application/get-subscriptions/use-get-subscriptions';
import { getSubscriptionSummary } from '@/features/subscriptions/domain/entities/subscription-summary.vo';

export const DashboardPage = () => {
	const { t } = useTranslation(['common', 'dashboard']);
	const { data: subscriptions = [], isLoading } = useGetSubscriptions();
	const summary = getSubscriptionSummary(subscriptions);

	return (
		<div className="space-y-2">
			<p className="text-sm text-muted-foreground">{t('dashboard:welcomeBack')}</p>
			<h1 className="font-semibold text-3xl tracking-tight">{t('common:app.name')}</h1>
			<p className="text-muted-foreground">{t('common:app.tagline')}</p>

			<section className="space-y-4">
				<div className="flex items-center gap-4">
					<div className="rounded-lg bg-primary/10 p-4">
						<p className="text-sm text-primary">{t('dashboard:activeSubscriptions')}</p>
						<h2 className="font-semibold text-xl">{isLoading ? '...' : summary.activeCount}</h2>
					</div>

					<div className="rounded-lg bg-primary/10 p-4">
						<p className="text-sm text-primary">{t('dashboard:monthlyEquivalent')}</p>
						<h2 className="font-semibold text-xl">
							{isLoading ? '...' : `${summary.monthlyEquivalentCents / 100} €`}
						</h2>
					</div>

					<div className="rounded-lg bg-primary/10 p-4">
						<p className="text-sm text-primary">{t('dashboard:annualEstimate')}</p>
						<h2 className="font-semibold text-xl">
							{isLoading ? '...' : `${summary.annualEstimateCents / 100} €`}
						</h2>
					</div>
				</div>
			</section>
		</div>
	);
};
