import { useTranslation } from 'react-i18next';

export const SubscriptionListHeader = () => {
	const { t } = useTranslation('subscriptions');

	return <h1 className="font-semibold text-3xl tracking-tight">{t('title')}</h1>;
};
