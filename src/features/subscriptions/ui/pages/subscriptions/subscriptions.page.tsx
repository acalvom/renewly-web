import { useTranslation } from 'react-i18next';
import { useGetSubscriptions } from '@/features/subscriptions/application/get-subscriptions/use-get-subscriptions';
import { SubscriptionList } from '@/features/subscriptions/ui/components/subscription-list/subscription-list.component';

export const SubscriptionsPage = () => {
	const { t } = useTranslation('subscriptions');
	const { data: subscriptions = [], isLoading, isError } = useGetSubscriptions();

	if (isLoading) {
		return <p className="text-muted-foreground">Loading subscriptions...</p>;
	}

	if (isError) {
		return <p className="text-destructive">Something went wrong loading subscriptions.</p>;
	}

	return (
		<div className="space-y-5">
			<div>
				<h1 className="font-semibold text-3xl tracking-tight">{t('title')}</h1>
				<p className="mt-2 text-muted-foreground">{t('searchPlaceholder')}</p>
			</div>

			<SubscriptionList subscriptions={subscriptions} />
		</div>
	);
};
