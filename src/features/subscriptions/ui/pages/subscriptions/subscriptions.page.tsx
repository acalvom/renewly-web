import { useTranslation } from 'react-i18next';

import { useGetSubscriptions } from '@/features/subscriptions/application/get-subscriptions/use-get-subscriptions';
import { Card, CardContent } from '@/shared/ui/shadcn/card';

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

			<section className="space-y-3">
				{subscriptions.map((subscription) => (
					<Card key={subscription.id} className="rounded-3xl shadow-none">
						<CardContent className="flex items-center justify-between p-4">
							<div>
								<p className="font-medium">{subscription.name}</p>
								<p className="text-muted-foreground text-sm">{subscription.category}</p>
							</div>

							<p className="font-medium">{subscription.amountCents / 100} €</p>
						</CardContent>
					</Card>
				))}
			</section>
		</div>
	);
};
