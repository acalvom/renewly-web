import { useTranslation } from 'react-i18next';

export const SubscriptionPageHeader = () => {
	const { t } = useTranslation('subscriptions');

	return (
		<div>
			<h1 className="font-semibold text-3xl tracking-tight">{t('title')}</h1>
			<p className="mt-2 text-muted-foreground">{t('searchPlaceholder')}</p>
		</div>
	);
};
