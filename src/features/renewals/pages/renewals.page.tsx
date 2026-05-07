import { useTranslation } from 'react-i18next';

export const RenewalsPage = () => {
	const { t } = useTranslation('renewals');

	return (
		<div className="space-y-4">
			<h1 className="font-semibold text-3xl tracking-tight">{t('title')}</h1>
			<p className="text-muted-foreground">{t('searchPlaceholder')}</p>
		</div>
	);
};
